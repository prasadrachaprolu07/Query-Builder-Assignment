import React from 'react';
import Condition from './Condition';

const ConditionGroup = ({ group, onGroupChange, onRemoveGroup }) => {

  const handleConditionChange = (index, updatedCondition) => {
    const newConditions = [...group.conditions];
    newConditions[index] = updatedCondition;
    onGroupChange({ ...group, conditions: newConditions });
  };

  const handleAddCondition = () => {
    onGroupChange({
      ...group,
      conditions: [...group.conditions, { field: '', operator: '', value: '' }]
    });
  };

  const handleRemoveCondition = (index) => {
    const newConditions = [...group.conditions];
    newConditions.splice(index, 1);
    onGroupChange({ ...group, conditions: newConditions });
  };

  const handleLogicChange = (e) => {
    onGroupChange({ ...group, logic: e.target.value });
  };

  const handleAddNestedGroup = () => {
    onGroupChange({
      ...group,
      groups: [...(group.groups || []), { logic: 'AND', conditions: [{ field: '', operator: '', value: '' }], groups: [] }]
    });
  };

  const handleNestedGroupChange = (index, updatedGroup) => {
    const newGroups = [...(group.groups || [])];
    newGroups[index] = updatedGroup;
    onGroupChange({ ...group, groups: newGroups });
  };

  const handleRemoveNestedGroup = (index) => {
    const newGroups = [...(group.groups || [])];
    newGroups.splice(index, 1);
    onGroupChange({ ...group, groups: newGroups });
  };

  return (
    <div className="border p-3 mb-3 rounded">
      <div className="mb-2">
        <label>Logic: </label>
        <select value={group.logic} onChange={handleLogicChange} className="ml-2 border p-1">
          <option value="AND">AND</option>
          <option value="OR">OR</option>
        </select>
        <button onClick={onRemoveGroup} className="ml-2 text-red-600">Remove Group</button>
      </div>

      {group.conditions.map((cond, idx) => (
        <Condition
          key={idx}
          condition={cond}
          onChange={(updatedCond) => handleConditionChange(idx, updatedCond)}
          onRemove={() => handleRemoveCondition(idx)}
        />
      ))}

      <button onClick={handleAddCondition} className="bg-gray-200 px-2 py-1 rounded mt-1 mr-1">Add Condition</button>
      <button onClick={handleAddNestedGroup} className="bg-gray-300 px-2 py-1 rounded mt-1">Add Nested Group</button>

      {group.groups && group.groups.map((nested, idx) => (
        <ConditionGroup
          key={idx}
          group={nested}
          onGroupChange={(updatedGroup) => handleNestedGroupChange(idx, updatedGroup)}
          onRemoveGroup={() => handleRemoveNestedGroup(idx)}
        />
      ))}
    </div>
  );
};

export default ConditionGroup;


