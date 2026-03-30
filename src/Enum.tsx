import React, { useState } from 'react';

enum Status {
    Success="SUCCESS",
    Failure="FAILURE",
    Pending="PENDING"
}

const StatusComponent: React.FC = () => {
  // Initialize state with the 'Pending' status
  const [currentStatus, setCurrentStatus] = useState<Status>(Status.Pending);

  // Function to simulate a status change
  const changeStatus = (newStatus: Status) => {
    setCurrentStatus(newStatus);
  };

  return (
    <div>
      <h1>Current Status: {currentStatus}</h1>
      <button onClick={() => changeStatus(Status.Success)}>Set to Success</button>
      <button onClick={() => changeStatus(Status.Failure)}>Set to Failure</button>
      <button onClick={() => changeStatus(Status.Pending)}>Set to Pending</button>
    </div>
  );
};

export default StatusComponent;