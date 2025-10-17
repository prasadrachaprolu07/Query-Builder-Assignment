import React from 'react';
const fields = {
  Status: ['Open', 'In Progress', 'Closed'],
  Priority: ['Low', 'Medium', 'High'],
  'Assigned To': ['User A', 'User B', 'User C'],
  Category: ['Bug', 'Feature', 'Task']
};

const operators = ['equals', 'not equals', 'contains', 'does not contain'];

const Condition = ({ condition, onChange, onRemove }) => {

  const handleFieldChange = (e) => {
    const field = e.target.value;
    onChange({ ...condition, field, value: '' });
  };

  const handleOperatorChange = (e) => {
    onChange({ ...condition, operator: e.target.value });
  };

  const handleValueChange = (e) => {
    onChange({ ...condition, value: e.target.value });
  };

  return (
    <div className="mb-2 flex items-center gap-2">
      <select value={condition.field} onChange={handleFieldChange} className="border p-1">
        <option value="">Select Field</option>
        {Object.keys(fields).map((f) => <option key={f} value={f}>{f}</option>)}
      </select>

      <select value={condition.operator} onChange={handleOperatorChange} className="border p-1">
        <option value="">Select Operator</option>
        {operators.map((op) => <option key={op} value={op}>{op}</option>)}
      </select>

      <select value={condition.value} onChange={handleValueChange} className="border p-1">
        <option value="">Select Value</option>
        {fields[condition.field]?.map((val) => <option key={val} value={val}>{val}</option>)}
      </select>

      <button onClick={onRemove} className="text-red-600 ml-2">Remove</button>
    </div>
  );
};

export default Condition;

