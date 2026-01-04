"""
LLM Service for parsing room descriptions
Uses Hugging Face models with keyword-based fallback
"""
import json
from typing import Dict, Any
import config


class LLMService:
    """Handles room description parsing using Hugging Face + keyword fallback"""
    
    def __init__(self):
        self._init_huggingface()
    
    def _init_huggingface(self):
        """Initialize Hugging Face model"""
        try:
            from transformers import AutoTokenizer, AutoModelForCausalLM
            import torch
            
            print(f"Loading Hugging Face model: {config.HF_MODEL}")
            self.tokenizer = AutoTokenizer.from_pretrained(config.HF_MODEL)
            
            # Set pad token if not set (needed for GPT-2)
            if self.tokenizer.pad_token is None:
                self.tokenizer.pad_token = self.tokenizer.eos_token
            
            self.hf_model = AutoModelForCausalLM.from_pretrained(
                config.HF_MODEL,
                torch_dtype=torch.float32,
                low_cpu_mem_usage=True
            )
            if config.HF_DEVICE == "cuda":
                self.hf_model = self.hf_model.to("cuda")
            print("Hugging Face model loaded successfully")
        except Exception as e:
            print(f"Error loading Hugging Face model: {e}")
            raise
    
    def parse_room_description(self, description: str) -> Dict[str, Any]:
        """
        Parse room description using keyword extraction
        (LLM is too unreliable for structured JSON, so we use direct keyword matching)
        
        Args:
            description: Natural language room description
            
        Returns:
            Dictionary with room, furniture, lighting, and windows data
        """
        # Store description for fallback use
        self.last_description = description
        
        # Use keyword-based parsing directly (more reliable than LLM JSON generation)
        return self._get_scene_from_keywords(description)
    
    def _get_scene_from_keywords(self, description: str = "") -> Dict[str, Any]:
        """Return a scene based on keyword parsing from description"""
        print(f"\n=== KEYWORD PARSING ===")
        print(f"Description: '{description}'")
        description_lower = description.lower()
        print(f"Lowercase: '{description_lower}'")
        
        # Parse furniture from description
        furniture = []
        # Order matters - check longer phrases first to avoid partial matches
        furniture_keywords = {
            "coffee table": {"type": "table", "position": [0, 0, 1.5], "rotation": 0, "scale": [1.2, 0.8, 0.4]},
            "nightstand": {"type": "table", "position": [1.2, 0, -1.2], "rotation": 0, "scale": [0.5, 0.5, 0.6]},
            "bookshelf": {"type": "bookshelf", "position": [-2, 0, 0], "rotation": 0, "scale": [1, 0.3, 2]},
            "sofa": {"type": "sofa", "position": [0, 0, 0], "rotation": 0, "scale": [2.5, 1, 0.8]},
            "couch": {"type": "sofa", "position": [0, 0, 0], "rotation": 0, "scale": [2.5, 1, 0.8]},
            "bed": {"type": "bed", "position": [0, 0, -1], "rotation": 0, "scale": [2, 1.8, 0.5]},
            "table": {"type": "table", "position": [0, 0, 1.5], "rotation": 0, "scale": [1.2, 1.2, 0.8]},
            "desk": {"type": "desk", "position": [2, 0, 0], "rotation": 90, "scale": [1.5, 0.7, 0.75]},
            "chair": {"type": "chair", "position": [2, 0, 1], "rotation": 180, "scale": [0.6, 0.6, 1]},
            "lamp": {"type": "lamp", "position": [1.5, 0, 1.5], "rotation": 0, "scale": [0.3, 0.3, 1.2]},
            "cabinet": {"type": "cabinet", "position": [-2, 0, -2], "rotation": 0, "scale": [1.5, 0.5, 1.5]}
        }
        
        # Track which furniture we've already added to avoid duplicates
        added_types = set()
        
        for keyword, furniture_item in furniture_keywords.items():
            if keyword in description_lower:
                item = furniture_item.copy()
                # Avoid adding duplicates (e.g., both "sofa" and "couch")
                if item["type"] not in added_types:
                    furniture.append(item)
                    added_types.add(item["type"])
                    print(f"  Found furniture: {keyword} -> {item['type']}")
        
        print(f"  Total furniture items: {len(furniture)}")
        
        # If no furniture detected, use bedroom defaults
        if not furniture:
            furniture = [
                {"type": "bed", "position": [0, 0, -1], "rotation": 0, "scale": [2, 1.8, 0.5]},
                {"type": "table", "position": [1.5, 0, 1], "rotation": 0, "scale": [1, 1, 0.6]}
            ]
        
        # Parse lighting - INCREASED DEFAULT INTENSITY
        lighting_type = "ambient"
        intensity = 1.0  # Increased from 0.7 for brighter renders
        color = [1.0, 0.95, 0.8]  # warm white default
        
        if "warm" in description_lower or "cozy" in description_lower:
            color = [1.0, 0.85, 0.6]  # warm orange
            intensity = 1.2  # Increased from 0.8
        elif "cool" in description_lower or "bright" in description_lower:
            color = [0.9, 0.95, 1.0]  # cool blue
            intensity = 1.3  # Increased from 1.0
        elif "dim" in description_lower or "dark" in description_lower:
            intensity = 0.6  # Increased from 0.4
        
        # Parse room style
        style = "modern"
        if "minimalist" in description_lower:
            style = "minimalist"
        elif "industrial" in description_lower:
            style = "industrial"
        elif "cozy" in description_lower or "warm" in description_lower:
            style = "cozy"
        
        # Room dimensions
        width = 5.0
        length = 6.0
        if "large" in description_lower or "spacious" in description_lower:
            width = 7.0
            length = 8.0
        elif "small" in description_lower or "compact" in description_lower:
            width = 4.0
            length = 4.5
        
        return {
            "room": {
                "width": width,
                "length": length,
                "height": 3.0,
                "style": style
            },
            "furniture": furniture,
            "lighting": {
                "type": lighting_type,
                "intensity": intensity,
                "color": color
            },
            "windows": [
                {"position": [0, length/2 - 0.5, 1.5], "size": [1.5, 2.0]}
            ] if "window" in description_lower else []
        }
