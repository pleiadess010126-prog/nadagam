from typing import Dict, Any
from .base import BaseAgent, AgentConfig, AgentResult

class ComposerAgent(BaseAgent):
    def __init__(self):
        super().__init__(AgentConfig(
            name="Composer",
            role="Music & Score",
            description="Composes original cinematic scores based on the movie's mood."
        ))

    async def run_task(self, task_payload: Dict[str, Any]) -> AgentResult:
        action = task_payload.get("action")
        
        if action == "compose_score":
            return self.compose_score(task_payload)
        
        return AgentResult(
            agent_name=self.config.name,
            success=False,
            message=f"Unknown action: {action}"
        )

    def compose_score(self, payload: Dict[str, Any]) -> AgentResult:
        mood = payload.get("mood", "epic")
        # Dummy composer logic
        score_data = {"audio_path": "/assets/score_1.wav", "duration": "120s"}
        
        return AgentResult(
            agent_name=self.config.name,
            success=True,
            data=score_data,
            message=f"Cinematic score with {mood} mood composed successfully."
        )
