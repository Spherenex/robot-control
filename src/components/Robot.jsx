import React, { useState, useEffect } from 'react';

const RobotControl = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [currentMovement, setCurrentMovement] = useState('S');
  const [connectionStatus, setConnectionStatus] = useState('Disconnected');

  // Firebase configuration
  const firebaseUrl = 'https://bosch-robot-default-rtdb.firebaseio.com';
  const movementPath = '1_BOSCH/Movements';

  const connectToFirebase = async () => {
    try {
      setConnectionStatus('Connecting...');
      // Test connection by reading current value
      const response = await fetch(`${firebaseUrl}/${movementPath}.json`);
      if (response.ok) {
        const data = await response.text();
        setCurrentMovement(data.replace(/"/g, '') || 'S');
        setIsConnected(true);
        setConnectionStatus('Connected');
      } else {
        throw new Error('Failed to connect');
      }
    } catch (error) {
      console.error('Connection failed:', error);
      setConnectionStatus('Connection Failed');
      setIsConnected(false);
    }
  };

  const sendCommand = async (command) => {
    if (!isConnected) {
      alert('Please connect to Firebase first');
      return;
    }

    try {
      const response = await fetch(`${firebaseUrl}/${movementPath}.json`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(command)
      });

      if (response.ok) {
        setCurrentMovement(command);
        console.log(`Command sent: ${command}`);
      } else {
        throw new Error('Failed to send command');
      }
    } catch (error) {
      console.error('Error sending command:', error);
      alert('Failed to send command');
    }
  };

  const buttonStyle = {
    backgroundColor: '#4CAF50',
    border: 'none',
    color: 'white',
    padding: '15px 32px',
    textAlign: 'center',
    textDecoration: 'none',
    display: 'inline-block',
    fontSize: '16px',
    margin: '4px 2px',
    cursor: 'pointer',
    borderRadius: '4px',
    minWidth: '120px',
    transition: 'background-color 0.3s'
  };

  const stopButtonStyle = {
    ...buttonStyle,
    backgroundColor: '#f44336'
  };

  const connectButtonStyle = {
    ...buttonStyle,
    backgroundColor: isConnected ? '#4CAF50' : '#2196F3',
    marginBottom: '20px'
  };

  const containerStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
    maxWidth: '500px',
    margin: '0 auto',
    backgroundColor: '#f5f5f5',
    borderRadius: '10px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
  };

  const titleStyle = {
    color: '#333',
    marginBottom: '20px',
    textAlign: 'center'
  };

  const statusStyle = {
    padding: '10px',
    borderRadius: '4px',
    marginBottom: '20px',
    textAlign: 'center',
    backgroundColor: isConnected ? '#d4edda' : '#f8d7da',
    color: isConnected ? '#155724' : '#721c24',
    border: `1px solid ${isConnected ? '#c3e6cb' : '#f5c6cb'}`,
    minWidth: '200px'
  };

  const controlGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '10px',
    alignItems: 'center',
    justifyItems: 'center',
    marginBottom: '20px'
  };

  const currentMovementStyle = {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#333',
    marginTop: '20px',
    padding: '10px',
    backgroundColor: '#e9ecef',
    borderRadius: '4px',
    border: '2px solid #dee2e6'
  };

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Robot Control Interface</h1>
      
      <div style={statusStyle}>
        Status: {connectionStatus}
      </div>

      <button 
        style={connectButtonStyle}
        onClick={connectToFirebase}
        onMouseOver={(e) => e.target.style.backgroundColor = isConnected ? '#45a049' : '#1976D2'}
        onMouseOut={(e) => e.target.style.backgroundColor = isConnected ? '#4CAF50' : '#2196F3'}
      >
        {isConnected ? 'Reconnect' : 'Connect to Firebase'}
      </button>

      <div style={controlGridStyle}>
        {/* Empty cell */}
        <div></div>
        
        {/* Forward button */}
        <button 
          style={buttonStyle}
          onClick={() => sendCommand('F')}
          onMouseOver={(e) => e.target.style.backgroundColor = '#45a049'}
          onMouseOut={(e) => e.target.style.backgroundColor = '#4CAF50'}
          disabled={!isConnected}
        >
          ⬆️ Forward
        </button>
        
        {/* Empty cell */}
        <div></div>
        
        {/* Left button */}
        <button 
          style={buttonStyle}
          onClick={() => sendCommand('L')}
          onMouseOver={(e) => e.target.style.backgroundColor = '#45a049'}
          onMouseOut={(e) => e.target.style.backgroundColor = '#4CAF50'}
          disabled={!isConnected}
        >
          ⬅️ Left
        </button>
        
        {/* Stop button */}
        <button 
          style={stopButtonStyle}
          onClick={() => sendCommand('S')}
          onMouseOver={(e) => e.target.style.backgroundColor = '#da190b'}
          onMouseOut={(e) => e.target.style.backgroundColor = '#f44336'}
          disabled={!isConnected}
        >
          🛑 Stop
        </button>
        
        {/* Right button */}
        <button 
          style={buttonStyle}
          onClick={() => sendCommand('R')}
          onMouseOver={(e) => e.target.style.backgroundColor = '#45a049'}
          onMouseOut={(e) => e.target.style.backgroundColor = '#4CAF50'}
          disabled={!isConnected}
        >
          ➡️ Right
        </button>
        
        {/* Empty cell */}
        <div></div>
        
        {/* Backward button */}
        <button 
          style={buttonStyle}
          onClick={() => sendCommand('B')}
          onMouseOver={(e) => e.target.style.backgroundColor = '#45a049'}
          onMouseOut={(e) => e.target.style.backgroundColor = '#4CAF50'}
        >
          ⬇️ Backward
        </button>
        
        {/* Empty cell */}
        <div></div>
      </div>

      <div style={currentMovementStyle}>
        Current Movement: {currentMovement}
      </div>

      <div style={{marginTop: '20px', fontSize: '14px', color: '#666', textAlign: 'center'}}>
        <p>Commands:</p>
        <p>F = Forward | B = Backward | L = Left | R = Right | S = Stop</p>
      </div>
    </div>
  );
};

export default RobotControl;