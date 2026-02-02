from typing import Dict, Any, List
from .base import BaseAgent, AgentConfig, AgentResult

class ProducerAgent(BaseAgent):
    def __init__(self):
        super().__init__(AgentConfig(
            name="Producer",
            role="Orchestrator",
            description="Orchestrates workflow, enforces checkpoints, consolidates MITS."
        ))

    async def run_task(self, task_payload: Dict[str, Any]) -> AgentResult:
        # Example logic: Parse project request and delegate
        action = task_payload.get("action")
        
        if action == "calculate_mits":
            return self.calculate_mits(task_payload)
        
        if action == "init_project":
            return self.initialize_project(task_payload)
        
        return AgentResult(
            agent_name=self.config.name,
            success=False,
            message=f"Unknown action: {action}"
        )

    def calculate_mits(self, payload: Dict[str, Any]) -> AgentResult:
        tier = payload.get("tier", "Starter")
        runtime = payload.get("runtime", 0)
        
        prices = {
            "Starter": 6,
            "Pro": 15,
            "Enterprise": 30
        }
        
        cost_per_min = prices.get(tier, 6)
        total_mits = runtime * cost_per_min
        
        return AgentResult(
            agent_name=self.config.name,
            success=True,
            data={"total_mits": float(total_mits), "currency": "USD"},
            message=f"MITS consolidated for {tier} tier."
        )

    def initialize_project(self, payload: Dict[str, Any]) -> AgentResult:
        project_name = payload.get("project_name", "Untitled")
        return AgentResult(
            agent_name=self.config.name,
            success=True,
            data={"project_id": "proj_123", "status": "Development"},
            message=f"Project '{project_name}' initialized successfully."
        )

