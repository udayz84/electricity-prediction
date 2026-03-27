import React from 'react';
import { motion } from 'framer-motion';
import './ApplianceChecklist.css';
import { getAllAppliances } from '../constants/houseAppliances';

const APPLIANCE_ICONS = {
  AC: '❄️',
  Lights: '💡',
  Fan: '🌀',
  'Washing Machine': '🧺',
  Microwave: '🍽️',
  Oven: '🔥',
  Dishwasher: '🍽️',
  Dryer: '🌪️',
  Motor: '⚙️',
  'Electric Stove': '🍳',
  Refrigerator: '🧊',
  TV: '📺',
  'Water Heater': '🚿',
  'Air Purifier': '🌬️',
  Humidifier: '💧',
  Dehumidifier: '🌡️'
};

const ApplianceChecklist = ({ appliances = getAllAppliances(), selectedAppliances }) => {
  const applianceList = appliances.map((name) => ({
    name,
    icon: APPLIANCE_ICONS[name] || '⚡'
  }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="appliance-checklist-container"
    >
      <h3 className="checklist-title">
        <span className="title-icon">📋</span>
        House Appliances
      </h3>
      <p className="checklist-subtitle">Static appliances for the selected house</p>
      
      <div className="checklist-grid">
        {applianceList.map((appliance) => {
          const isSelected = selectedAppliances.includes(appliance.name);
          
          return (
            <motion.label
              key={appliance.name}
              className={`appliance-checkbox ${isSelected ? 'selected' : ''}`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <input
                type="checkbox"
                checked={isSelected}
                readOnly
              />
              <span className="checkbox-icon">{appliance.icon}</span>
              <span className="checkbox-label">{appliance.name}</span>
            </motion.label>
          );
        })}
      </div>
      
      {selectedAppliances.length > 0 && (
        <div className="selected-count">
          {selectedAppliances.length} appliance{selectedAppliances.length !== 1 ? 's' : ''} selected
        </div>
      )}
    </motion.div>
  );
};

export default ApplianceChecklist;
