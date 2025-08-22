"use client"
import React, { useState, useEffect } from 'react';
import { Calendar, Save, Plus, Trash2, BookOpen, School, Clock } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

const ExamTimetable = () => {
  const [selectedMedium, setSelectedMedium] = useState('');
  const [selectedExamType, setSelectedExamType] = useState('');
  const [selectedClasses, setSelectedClasses] = useState({});
  const [timetableData, setTimetableData] = useState({});
  const [dates, setDates] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saveStatus, setSaveStatus] = useState('');

  // Mock Data
  const mockData = {
    mediums: [
      { id: 'gujarati', name: 'Gujarati' },
      { id: 'english', name: 'English' },
      { id: 'hindi', name: 'Hindi' }
    ],
    examTypes: [
      { id: 'unit1', name: 'Unit Test 1' },
      { id: 'unit2', name: 'Unit Test 2' },
      { id: 'midterm', name: 'Mid Term' },
      { id: 'final', name: 'Final Exam' }
    ],
    classes: {
      gujarati: [
        { id: 'std1-g', name: 'Standard 1 (Gujarati)' },
        { id: 'std2-g', name: 'Standard 2 (Gujarati)' },
        { id: 'std3-g', name: 'Standard 3 (Gujarati)' },
        { id: 'std4-g', name: 'Standard 4 (Gujarati)' },
        { id: 'std5-g', name: 'Standard 5 (Gujarati)' }
      ],
      english: [
        { id: 'std1-e', name: 'Standard 1 (English)' },
        { id: 'std2-e', name: 'Standard 2 (English)' },
        { id: 'std3-e', name: 'Standard 3 (English)' },
        { id: 'std4-e', name: 'Standard 4 (English)' },
        { id: 'std5-e', name: 'Standard 5 (English)' }
      ],
      hindi: [
        { id: 'std1-h', name: 'Standard 1 (Hindi)' },
        { id: 'std2-h', name: 'Standard 2 (Hindi)' },
        { id: 'std3-h', name: 'Standard 3 (Hindi)' },
        { id: 'std4-h', name: 'Standard 4 (Hindi)' },
        { id: 'std5-h', name: 'Standard 5 (Hindi)' }
      ]
    },
    subjects: {
      'std1-g': ['ગુજરાતી', 'ગણિત', 'પર્યાવરણ', 'ચિત્રકળા'],
      'std2-g': ['ગુજરાતી', 'ગણિત', 'પર્યાવરણ', 'ચિત્રકળા', 'નૈતિક શિક્ષણ'],
      'std3-g': ['ગુજરાતી', 'ગણિત', 'પર્યાવરણ', 'અંગ્રેજી', 'સામાજિક વિજ્ઞાન'],
      'std4-g': ['ગુજરાતી', 'ગણિત', 'વિજ્ઞાન', 'અંગ્રેજી', 'સામાજિક વિજ્ઞાન'],
      'std5-g': ['ગુજરાતી', 'ગણિત', 'વિજ્ઞાન', 'અંગ્રેજી', 'સામાજિક વિજ્ઞાન', 'સંસ્કૃત'],
      'std1-e': ['English', 'Mathematics', 'Environmental Studies', 'Art'],
      'std2-e': ['English', 'Mathematics', 'Environmental Studies', 'Art', 'Moral Science'],
      'std3-e': ['English', 'Mathematics', 'Environmental Studies', 'Hindi', 'Social Studies'],
      'std4-e': ['English', 'Mathematics', 'Science', 'Hindi', 'Social Studies'],
      'std5-e': ['English', 'Mathematics', 'Science', 'Hindi', 'Social Studies', 'Computer'],
      'std1-h': ['हिंदी', 'गणित', 'पर्यावरण अध्ययन', 'कला'],
      'std2-h': ['हिंदी', 'गणित', 'पर्यावरण अध्ययन', 'कला', 'नैतिक शिक्षा'],
      'std3-h': ['हिंदी', 'गणित', 'पर्यावरण अध्ययन', 'अंग्रेजी', 'सामाजिक अध्ययन'],
      'std4-h': ['हिंदी', 'गणित', 'विज्ञान', 'अंग्रेजी', 'सामाजिक अध्ययन'],
      'std5-h': ['हिंदी', 'गणित', 'विज्ञान', 'अंग्रेजी', 'सामाजिक अध्ययन', 'संस्कृत']
    }
  };

  // Mock API for fetching data
  const fetchData = async (medium, examType) => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Generate exam dates (next 10 days)
    const examDates = [];
    const today = new Date();
    for (let i = 1; i <= 10; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      examDates.push(date.toISOString().split('T')[0]);
    }
    
    setDates(examDates);
    setLoading(false);
  };

  // Mock API for saving data
  const saveData = async (data) => {
    setLoading(true);
    setSaveStatus('Saving...');
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    console.log('Saving timetable data:', JSON.stringify(data, null, 2));
    setSaveStatus('Saved successfully!');
    setLoading(false);
    
    setTimeout(() => setSaveStatus(''), 3000);
  };

  // Generate exam dates when medium and exam type are selected
  useEffect(() => {
    if (selectedMedium && selectedExamType) {
      fetchData(selectedMedium, selectedExamType);
      setSelectedClasses({});
      setTimetableData({});
    }
  }, [selectedMedium, selectedExamType]);

  const handleClassSelect = (index, classId) => {
    setSelectedClasses(prev => ({
      ...prev,
      [index]: classId
    }));
  };

  const handleSubjectSelect = (date, classIndex, subject) => {
    setTimetableData(prev => ({
      ...prev,
      [`${date}_${classIndex}`]: subject
    }));
  };

  const addColumn = () => {
    const newIndex = Object.keys(selectedClasses).length;
    setSelectedClasses(prev => ({
      ...prev,
      [newIndex]: ''
    }));
  };

  const removeColumn = (index) => {
    const newSelectedClasses = { ...selectedClasses };
    delete newSelectedClasses[index];
    
    // Re-index the remaining classes
    const reindexed = {};
    Object.values(newSelectedClasses).forEach((classId, i) => {
      reindexed[i] = classId;
    });
    
    setSelectedClasses(reindexed);
    
    // Clean up timetable data
    const newTimetableData = {};
    Object.keys(timetableData).forEach(key => {
      const [date, oldIndex] = key.split('_');
      if (parseInt(oldIndex) !== index) {
        const adjustedIndex = parseInt(oldIndex) > index ? parseInt(oldIndex) - 1 : parseInt(oldIndex);
        newTimetableData[`${date}_${adjustedIndex}`] = timetableData[key];
      }
    });
    
    setTimetableData(newTimetableData);
  };

  const handleSave = () => {
    const dataToSave = {
      medium: selectedMedium,
      examType: selectedExamType,
      classes: selectedClasses,
      timetable: timetableData,
      dates: dates
    };
    saveData(dataToSave);
  };

  const getAvailableClasses = () => {
    return mockData.classes[selectedMedium] || [];
  };

  const getAvailableSubjects = (classId) => {
    return mockData.subjects[classId] || [];
  };

  return (
    <div className="p-6 max-w-7xl mx-auto bg-white">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-6">
          <School className="w-8 h-8 text-blue-600" />
          <h1 className="text-3xl font-bold text-gray-800">Exam Timetable Manager</h1>
        </div>
        
        {/* Selection Controls */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Select Medium
            </label>
            <select
              value={selectedMedium}
              onChange={(e) => setSelectedMedium(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Choose Medium</option>
              {mockData.mediums.map(medium => (
                <option key={medium.id} value={medium.id}>
                  {medium.name}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Select Exam Type
            </label>
            <select
              value={selectedExamType}
              onChange={(e) => setSelectedExamType(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              disabled={!selectedMedium}
            >
              <option value="">Choose Exam Type</option>
              {mockData.examTypes.map(exam => (
                <option key={exam.id} value={exam.id}>
                  {exam.name}
                </option>
              ))}
            </select>
          </div>
        </div>
        
        {saveStatus && (
          <Alert className="mb-4">
            <AlertDescription className="text-green-700">
              {saveStatus}
            </AlertDescription>
          </Alert>
        )}
      </div>

      {selectedMedium && selectedExamType && (
        <div className="bg-gray-50 rounded-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Timetable for {mockData.mediums.find(m => m.id === selectedMedium)?.name} - {mockData.examTypes.find(e => e.id === selectedExamType)?.name}
            </h2>
            <div className="flex gap-3">
              <button
                onClick={addColumn}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add Class
              </button>
              <button
                onClick={handleSave}
                disabled={loading}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2 transition-colors disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                {loading ? 'Saving...' : 'Save Timetable'}
              </button>
            </div>
          </div>

          {loading && dates.length === 0 ? (
            <div className="text-center py-8">
              <Clock className="w-8 h-8 animate-spin mx-auto mb-4 text-blue-600" />
              <p className="text-gray-600">Loading exam dates...</p>
            </div>
          ) : (
            <div className="overflow-x-auto bg-white rounded-lg shadow">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border border-gray-300 p-3 text-left font-semibold">
                      Date
                    </th>
                    {Object.keys(selectedClasses).map((index) => (
                      <th key={index} className="border border-gray-300 p-2 min-w-48">
                        <div className="flex items-center gap-2">
                          <select
                            value={selectedClasses[index] || ''}
                            onChange={(e) => handleClassSelect(index, e.target.value)}
                            className="flex-1 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          >
                            <option value="">Select Class</option>
                            {getAvailableClasses().map(cls => (
                              <option key={cls.id} value={cls.id}>
                                {cls.name}
                              </option>
                            ))}
                          </select>
                          <button
                            onClick={() => removeColumn(parseInt(index))}
                            className="p-1 text-red-600 hover:bg-red-100 rounded transition-colors"
                            title="Remove Class"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {dates.map((date, dateIndex) => (
                    <tr key={date} className={dateIndex % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                      <td className="border border-gray-300 p-3 font-medium">
                        {new Date(date).toLocaleDateString('en-IN', {
                          weekday: 'short',
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </td>
                      {Object.keys(selectedClasses).map((classIndex) => {
                        const classId = selectedClasses[classIndex];
                        const subjects = getAvailableSubjects(classId);
                        const cellKey = `${date}_${classIndex}`;
                        
                        return (
                          <td key={classIndex} className="border border-gray-300 p-2">
                            {classId ? (
                              <select
                                value={timetableData[cellKey] || ''}
                                onChange={(e) => handleSubjectSelect(date, classIndex, e.target.value)}
                                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              >
                                <option value="">Select Subject</option>
                                {subjects.map(subject => (
                                  <option key={subject} value={subject}>
                                    {subject}
                                  </option>
                                ))}
                              </select>
                            ) : (
                              <div className="text-gray-400 text-center py-2 text-sm">
                                Select class first
                              </div>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ExamTimetable;