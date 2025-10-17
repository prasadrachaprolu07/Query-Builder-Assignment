import React, { useState } from 'react';
import ConditionGroup from './ConditionGroup';
import './QueryBuilder.css';


const QueryBuilder = () => {
  const [groups, setGroups] = useState([
    { logic: 'AND', conditions: [{ field: '', operator: '', value: '' }], groups: [] }
  ]);

  const handleGroupChange = (index, updatedGroup) => {
    const newGroups = [...groups];
    newGroups[index] = updatedGroup;
    setGroups(newGroups);
  };

  const handleAddGroup = () => {
    setGroups([
      ...groups,
      { logic: 'AND', conditions: [{ field: '', operator: '', value: '' }], groups: [] }
    ]);
  };

  const handleRemoveGroup = (index) => {
    const newGroups = [...groups];
    newGroups.splice(index, 1);
    setGroups(newGroups);
  };

  return (
    <div className="p-4 bg-white rounded shadow">
      <h2 className="text-xl font-bold mb-4">Query Builder</h2>
      {groups.map((group, idx) => (
        <ConditionGroup
          key={idx}
          group={group}
          onGroupChange={(updatedGroup) => handleGroupChange(idx, updatedGroup)}
          onRemoveGroup={() => handleRemoveGroup(idx)}
        />
      ))}
      <button
        onClick={handleAddGroup}
        className="bg-blue-600 text-white px-4 py-2 rounded mt-2"
      >
        Add Group
      </button>
      <h3 className="mt-4 font-semibold">JSON Output:</h3>
      <pre className="bg-gray-100 p-2 rounded">{JSON.stringify(groups, null, 2)}</pre>
    </div>
  );
};

export default QueryBuilder;

