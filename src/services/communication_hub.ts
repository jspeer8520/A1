export interface AgentMessage {
  from: string;
  to: string;
  type: string;
  payload: any;
  timestamp: string;
}

export class CommunicationHub {
  private messageSubscribers: Map<string, Function[]> = new Map();
  private messageHistory: AgentMessage[] = [];

  async broadcastMessage(message: AgentMessage): Promise<void> {
    message.timestamp = new Date().toISOString();
    this.messageHistory.push(message);
  }

  async subscribeToAgent(agentId: string, handler: Function): Promise<void> {
    if (!this.messageSubscribers.has(agentId)) {
      this.messageSubscribers.set(agentId, []);
    }
    this.messageSubscribers.get(agentId)!.push(handler);
  }

  registerAgent(agentId: string): void {
    console.log(`Registered agent: ${agentId}`);
  }
}
