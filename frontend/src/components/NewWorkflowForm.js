import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import ApplianceChecklist from './ApplianceChecklist';
import TimeRangeSelector from './TimeRangeSelector';
import PredictionInput from './PredictionInput';
import { getHouseAppliances } from '../constants/houseAppliances';
import './NewWorkflowForm.css';

const NewWorkflowForm = ({ onAnalyze, loading }) => {
  const [selectedAppliances, setSelectedAppliances] = useState([]);
  const [selectedRange, setSelectedRange] = useState(null);
  const [inputYear, setInputYear] = useState(new Date().getFullYear() + 1);
  const [inputMonth, setInputMonth] = useState(new Date().getMonth() + 1);
  const [inputHouse, setInputHouse] = useState(1);

  const houseAppliances = useMemo(() => getHouseAppliances(inputHouse), [inputHouse]);

  useEffect(() => {
    setSelectedAppliances(houseAppliances);
  }, [houseAppliances]);

  const handleAnalyze = () => {
    if (selectedAppliances.length === 0) {
      alert('Please select at least one appliance');
      return;
    }

    if (!selectedRange) {
      alert('Please select a time range (Past Month or Past Year)');
      return;
    }

    const requestData = {
      appliances: selectedAppliances,
      range: selectedRange, // 'month' or 'year'
      predictionYear: inputYear,
      predictionMonth: inputMonth,
      houseId: inputHouse
    };

    onAnalyze(requestData);
  };

  const canAnalyze = selectedRange !== null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="new-workflow-form"
    >
      <ApplianceChecklist
        appliances={houseAppliances}
        selectedAppliances={selectedAppliances}
      />

      <TimeRangeSelector
        selectedRange={selectedRange}
        onSelectRange={setSelectedRange}
      />

      <PredictionInput
        inputYear={inputYear}
        inputMonth={inputMonth}
        inputHouse={inputHouse}
        onYearChange={setInputYear}
        onMonthChange={setInputMonth}
        onHouseChange={setInputHouse}
      />

      <motion.button
        onClick={handleAnalyze}
        disabled={!canAnalyze || loading}
        className={`analyze-button ${canAnalyze ? 'enabled' : 'disabled'}`}
        whileHover={canAnalyze ? { scale: 1.02 } : {}}
        whileTap={canAnalyze ? { scale: 0.98 } : {}}
      >
        {loading ? (
          <>
            <span className="spinner"></span>
            Analyzing...
          </>
        ) : (
          <>
            <span>🚀</span>
            Analyze Consumption
          </>
        )}
      </motion.button>
    </motion.div>
  );
};

export default NewWorkflowForm;
