import type { NodeType, WorkflowNodeData, TriggerNodeData, ConditionNodeData, ActionNodeData, NotificationNodeData, DelayNodeData } from '../../types';
import { useWorkflowStore } from '../../store/workflowStore';

interface NodeFormProps {
  nodeId: string;
  nodeType: NodeType;
  data: WorkflowNodeData;
}

// --------------- Trigger Form ---------------
const TriggerForm = ({ nodeId, data }: { nodeId: string; data: TriggerNodeData }) => {
  const update = useWorkflowStore(s => s.updateNodeData);
  return (
    <>
      <div className="form-group">
        <label className="form-label">Label</label>
        <input className="form-input" value={data.label} onChange={e => update(nodeId, { label: e.target.value })} />
      </div>
      <div className="form-group">
        <label className="form-label">Event Type</label>
        <select className="form-select" value={data.event} onChange={e => update(nodeId, { event: e.target.value })}>
          <option value="employee_hired">Employee Hired</option>
          <option value="employee_terminated">Employee Terminated</option>
          <option value="leave_requested">Leave Requested</option>
          <option value="review_cycle_start">Review Cycle Start</option>
          <option value="promotion_approved">Promotion Approved</option>
          <option value="training_completed">Training Completed</option>
          <option value="expense_submitted">Expense Submitted</option>
          <option value="ticket_created">Ticket Created</option>
        </select>
      </div>
      <div className="form-group">
        <label className="form-label">Department Filter</label>
        <select className="form-select" value={data.department} onChange={e => update(nodeId, { department: e.target.value })}>
          <option value="All">All Departments</option>
          <option value="Engineering">Engineering</option>
          <option value="HR">HR</option>
          <option value="Finance">Finance</option>
          <option value="Sales">Sales</option>
          <option value="Marketing">Marketing</option>
          <option value="Operations">Operations</option>
          <option value="Legal">Legal</option>
        </select>
      </div>
      <div className="form-group">
        <label className="form-label">Description</label>
        <textarea className="form-textarea" value={data.description} onChange={e => update(nodeId, { description: e.target.value })} placeholder="Describe this trigger…" />
      </div>
    </>
  );
};

// --------------- Condition Form ---------------
const ConditionForm = ({ nodeId, data }: { nodeId: string; data: ConditionNodeData }) => {
  const update = useWorkflowStore(s => s.updateNodeData);
  return (
    <>
      <div className="form-group">
        <label className="form-label">Label</label>
        <input className="form-input" value={data.label} onChange={e => update(nodeId, { label: e.target.value })} />
      </div>
      <div className="form-group">
        <label className="form-label">Field</label>
        <select className="form-select" value={data.field} onChange={e => update(nodeId, { field: e.target.value })}>
          <option value="department">Department</option>
          <option value="leave_days">Leave Days</option>
          <option value="employee_tenure">Tenure (years)</option>
          <option value="salary_band">Salary Band</option>
          <option value="completion_rate">Completion Rate (%)</option>
          <option value="headcount">Headcount</option>
          <option value="role_level">Role Level</option>
          <option value="location">Location</option>
        </select>
      </div>
      <div className="form-group">
        <label className="form-label">Operator</label>
        <select className="form-select" value={data.operator} onChange={e => update(nodeId, { operator: e.target.value })}>
          <option value="equals">Equals (=)</option>
          <option value="not_equals">Not Equals (≠)</option>
          <option value="greater_than">Greater Than (&gt;)</option>
          <option value="less_than">Less Than (&lt;)</option>
          <option value="contains">Contains</option>
          <option value="not_contains">Does Not Contain</option>
        </select>
      </div>
      <div className="form-group">
        <label className="form-label">Value</label>
        <input className="form-input" value={data.value} onChange={e => update(nodeId, { value: e.target.value })} placeholder="Enter comparison value…" />
      </div>
      <div className="form-group">
        <label className="form-label">Description</label>
        <textarea className="form-textarea" value={data.description} onChange={e => update(nodeId, { description: e.target.value })} placeholder="Describe this condition…" />
      </div>
    </>
  );
};

// --------------- Action Form ---------------
const ActionForm = ({ nodeId, data }: { nodeId: string; data: ActionNodeData }) => {
  const update = useWorkflowStore(s => s.updateNodeData);
  return (
    <>
      <div className="form-group">
        <label className="form-label">Label</label>
        <input className="form-input" value={data.label} onChange={e => update(nodeId, { label: e.target.value })} />
      </div>
      <div className="form-group">
        <label className="form-label">Action Type</label>
        <select className="form-select" value={data.actionType} onChange={e => update(nodeId, { actionType: e.target.value })}>
          <option value="approval_request">Approval Request</option>
          <option value="provision_access">Provision Access</option>
          <option value="revoke_access">Revoke Access</option>
          <option value="create_document">Create Document</option>
          <option value="update_record">Update Record</option>
          <option value="schedule_meeting">Schedule Meeting</option>
          <option value="escalation">Escalation</option>
          <option value="assign_training">Assign Training</option>
          <option value="payroll_update">Payroll Update</option>
        </select>
      </div>
      <div className="form-group">
        <label className="form-label">Assignee</label>
        <input className="form-input" value={data.assignee} onChange={e => update(nodeId, { assignee: e.target.value })} placeholder="Team or person name…" />
      </div>
      <div className="form-group">
        <label className="form-label">Priority</label>
        <select className="form-select" value={data.priority} onChange={e => update(nodeId, { priority: e.target.value })}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
          <option value="critical">Critical</option>
        </select>
      </div>
      <div className="form-group">
        <label className="form-label">Description</label>
        <textarea className="form-textarea" value={data.description} onChange={e => update(nodeId, { description: e.target.value })} placeholder="Describe this action…" />
      </div>
    </>
  );
};

// --------------- Notification Form ---------------
const NotificationForm = ({ nodeId, data }: { nodeId: string; data: NotificationNodeData }) => {
  const update = useWorkflowStore(s => s.updateNodeData);
  return (
    <>
      <div className="form-group">
        <label className="form-label">Label</label>
        <input className="form-input" value={data.label} onChange={e => update(nodeId, { label: e.target.value })} />
      </div>
      <div className="form-group">
        <label className="form-label">Channel</label>
        <select className="form-select" value={data.channel} onChange={e => update(nodeId, { channel: e.target.value })}>
          <option value="email">Email</option>
          <option value="slack">Slack</option>
          <option value="sms">SMS</option>
          <option value="teams">MS Teams</option>
          <option value="webhook">Webhook</option>
        </select>
      </div>
      <div className="form-group">
        <label className="form-label">Recipients</label>
        <input className="form-input" value={data.recipients} onChange={e => update(nodeId, { recipients: e.target.value })} placeholder="new_employee, manager, hr_team…" />
      </div>
      <div className="form-group">
        <label className="form-label">Template</label>
        <select className="form-select" value={data.template} onChange={e => update(nodeId, { template: e.target.value })}>
          <option value="default">Default</option>
          <option value="welcome_onboard">Welcome Onboard</option>
          <option value="leave_decision">Leave Decision</option>
          <option value="review_kickoff">Review Kickoff</option>
          <option value="review_complete">Review Complete</option>
          <option value="escalation_alert">Escalation Alert</option>
          <option value="reminder">Reminder</option>
        </select>
      </div>
      <div className="form-group">
        <label className="form-label">Subject / Title</label>
        <input className="form-input" value={data.subject} onChange={e => update(nodeId, { subject: e.target.value })} placeholder="Message subject…" />
      </div>
      <div className="form-group">
        <label className="form-label">Description</label>
        <textarea className="form-textarea" value={data.description} onChange={e => update(nodeId, { description: e.target.value })} placeholder="Describe this notification…" />
      </div>
    </>
  );
};

// --------------- Delay Form ---------------
const DelayForm = ({ nodeId, data }: { nodeId: string; data: DelayNodeData }) => {
  const update = useWorkflowStore(s => s.updateNodeData);
  return (
    <>
      <div className="form-group">
        <label className="form-label">Label</label>
        <input className="form-input" value={data.label} onChange={e => update(nodeId, { label: e.target.value })} />
      </div>
      <div className="form-group">
        <label className="form-label">Duration</label>
        <div className="form-number">
          <input
            type="number"
            className="form-input"
            min={1}
            value={data.duration}
            onChange={e => update(nodeId, { duration: Number(e.target.value) })}
          />
          <select className="form-select" value={data.unit} onChange={e => update(nodeId, { unit: e.target.value })}>
            <option value="minutes">Minutes</option>
            <option value="hours">Hours</option>
            <option value="days">Days</option>
            <option value="weeks">Weeks</option>
          </select>
        </div>
      </div>
      <div className="form-group">
        <label className="form-label">Description</label>
        <textarea className="form-textarea" value={data.description} onChange={e => update(nodeId, { description: e.target.value })} placeholder="Describe this delay…" />
      </div>
    </>
  );
};

// --------------- Dispatcher ---------------
export const NodeForm = ({ nodeId, nodeType, data }: NodeFormProps) => {
  switch (nodeType) {
    case 'trigger': return <TriggerForm nodeId={nodeId} data={data as TriggerNodeData} />;
    case 'condition': return <ConditionForm nodeId={nodeId} data={data as ConditionNodeData} />;
    case 'action': return <ActionForm nodeId={nodeId} data={data as ActionNodeData} />;
    case 'notification': return <NotificationForm nodeId={nodeId} data={data as NotificationNodeData} />;
    case 'delay': return <DelayForm nodeId={nodeId} data={data as DelayNodeData} />;
    default: return null;
  }
};
