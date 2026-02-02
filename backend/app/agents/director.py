from typing import Dict, Any
from .base import BaseAgent, AgentConfig, AgentResult

class DirectorAgent(BaseAgent):
    def __init__(self):
        super().__init__(AgentConfig(
            name="Director",
            role="Creative Vision",
            description="Interprets scripts and provides creative direction for scenes."
        ))

    async def run_task(self, task_payload: Dict[str, Any]) -> AgentResult:
        action = task_payload.get("action")
        
        if action == "direct_scene":
            return self.direct_scene(task_payload)
        
        return AgentResult(
            agent_name=self.config.name,
            success=False,
            message=f"Unknown action: {action}"
        )

    def direct_scene(self, payload: Dict[str, Any]) -> AgentResult:
        script_snippet = payload.get("script_snippet", "")
        # Dummy direction logic
        direction = f"Focus on the emotional core. Shot list: Wide shot, then close-up on actor. Mood: Cinematic."
        
        return AgentResult(
            agent_name=self.config.name,
            success=True,
            data={"direction": direction, "shot_count": 2},
            message="Scene directed successfully."
        )
