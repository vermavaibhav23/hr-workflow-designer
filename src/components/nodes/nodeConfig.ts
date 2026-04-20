import type { NodeType } from '../types';

export const NODE_CONFIG: Record<NodeType, {
  label: string;
  description: string;
  color: string;
  bg: string;
  emoji: string;
}> = {
  trigger: {
    label: 'Trigger',
    description: 'Starts the workflow on an event',
    color: 'var(--node-trigger)',
    bg: 'var(--node-trigger-bg)',
    emoji: '⚡',
  },
  condition: {
    label: 'Condition',
    description: 'Branch based on field logic',
    color: 'var(--node-condition)',
    bg: 'var(--node-condition-bg)',
    emoji: '◇',
  },
  action: {
    label: 'Action',
    description: 'Perform a task or operation',
    color: 'var(--node-action)',
    bg: 'var(--node-action-bg)',
    emoji: '▶',
  },
  notification: {
    label: 'Notification',
    description: 'Send email, Slack, or SMS',
    color: 'var(--node-notification)',
    bg: 'var(--node-notification-bg)',
    emoji: '◉',
  },
  delay: {
    label: 'Delay',
    description: 'Wait for a period of time',
    color: 'var(--node-delay)',
    bg: 'var(--node-delay-bg)',
    emoji: '◷',
  },
};
