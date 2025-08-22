"use client"
import React, { useState, useEffect } from 'react';
import { Users, Save, Download, BookOpen, GraduationCap, Edit3, CheckCircle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

const StudentMarksEntry = () => {
  const [selectedMedium, setSelectedMedium] = useState('gujarati');
  const [selectedStandard, setSelectedStandard] = useState('std4-g');
  const [selectedSubject, setSelectedSubject] = useState('ગણિત');
  const [selectedExamType, setSelectedExamType] = useState('unit1');
  const [markingSystem, setMarkingSystem] = useState('marks'); // 'marks' or 'grades'
  const [studentsData, setStudentsData] = useState([]);
  const [marksData, setMarksData] = useState({});
  const [loading, setLoading] = useState(false);
  const [saveStatus, setSaveStatus] = useState('');
  const [maxMarks, setMaxMarks] = useState(100);

  // Mock Data
  const mockData = {
    mediums: [
      { id: 'gujarati', name: 'Gujarati' },
      { id: 'english', name: 'English' },
      { id: 'hindi', name: 'Hindi' }
    ],
    examTypes: [
      { id: 'unit1', name: 'Unit Test 1', maxMarks: 50 },
      { id: 'unit2', name: 'Unit Test 2', maxMarks: 50 },
      { id: 'midterm', name: 'Mid Term Exam', maxMarks: 80 },
      { id: 'final', name: 'Final Exam', maxMarks: 100 }
    ],
    standards: {
      gujarati: [
        { id: 'std1-g', name: 'Standard 1', subjects: ['ગુજરાતી', 'ગણિત', 'પર્યાવરણ', 'ચિત્રકળા'] },
        { id: 'std2-g', name: 'Standard 2', subjects: ['ગુજરાતી', 'ગણિત', 'પર્યાવરણ', 'ચિત્રકળા', 'નૈતિક શિક્ષણ'] },
        { id: 'std3-g', name: 'Standard 3', subjects: ['ગુજરાતી', 'ગણિત', 'પર્યાવરણ', 'અંગ્રેજી', 'સામાજિક વિજ્ઞાન'] },
        { id: 'std4-g', name: 'Standard 4', subjects: ['ગુજરાતી', 'ગણિત', 'વિજ્ઞાન', 'અંગ્રેજી', 'સામાજિક વિજ્ઞાન'] },
        { id: 'std5-g', name: 'Standard 5', subjects: ['ગુજરાતી', 'ગણિત', 'વિજ્ઞાન', 'અંગ્રેજી', 'સામાજિક વિજ્ઞાન', 'સંસ્કૃત'] }
      ],
      english: [
        { id: 'std1-e', name: 'Standard 1', subjects: ['English', 'Mathematics', 'Environmental Studies', 'Art'] },
        { id: 'std2-e', name: 'Standard 2', subjects: ['English', 'Mathematics', 'Environmental Studies', 'Art', 'Moral Science'] },
        { id: 'std3-e', name: 'Standard 3', subjects: ['English', 'Mathematics', 'Environmental Studies', 'Hindi', 'Social Studies'] },
        { id: 'std4-e', name: 'Standard 4', subjects: ['English', 'Mathematics', 'Science', 'Hindi', 'Social Studies'] },
        { id: 'std5-e', name: 'Standard 5', subjects: ['English', 'Mathematics', 'Science', 'Hindi', 'Social Studies', 'Computer'] }
      ],
      hindi: [
        { id: 'std1-h', name: 'Standard 1', subjects: ['हिंदी', 'गणित', 'पर्यावरण अध्ययन', 'कला'] },
        { id: 'std2-h', name: 'Standard 2', subjects: ['हिंदी', 'गणित', 'पर्यावरण अध्ययन', 'कला', 'नैतिक शिक्षा'] },
        { id: 'std3-h', name: 'Standard 3', subjects: ['हिंदी', 'गणित', 'पर्यावरण अध्ययन', 'अंग्रेजी', 'सामाजिक अध्ययन'] },
        { id: 'std4-h', name: 'Standard 4', subjects: ['हिंदी', 'गणित', 'विज्ञान', 'अंग्रेजी', 'सामाजिक अध्ययन'] },
        { id: 'std5-h', name: 'Standard 5', subjects: ['हिंदी', 'गणित', 'विज्ञान', 'अंग्रेजी', 'सामाजिक अध्ययन', 'संस्कृत'] }
      ]
    },
    students: {
      'std4-g': [
        { rollNo: '001', name: 'અમિત પટેલ', fatherName: 'રામેશ પટેલ', address: 'અમદાવાદ', phone: '9876543210' },
        { rollNo: '002', name: 'પ્રિયા શર્મા', fatherName: 'સુરેશ શર્મા', address: 'સુરત', phone: '9876543211' },
        { rollNo: '003', name: 'રાહુલ વર્મા', fatherName: 'વિનોદ વર્મા', address: 'રાજકોટ', phone: '9876543212' },
        { rollNo: '004', name: 'કાજલ દેસાઈ', fatherName: 'કિરણ દેસાઈ', address: 'વડોદરા', phone: '9876543213' },
        { rollNo: '005', name: 'વિશાલ ગુપ્તા', fatherName: 'અશોક ગુપ્તા', address: 'અમદાવાદ', phone: '9876543214' },
        { rollNo: '006', name: 'રીતા જોશી', fatherName: 'પ્રકાશ જોશી', address: 'સુરત', phone: '9876543215' },
        { rollNo: '007', name: 'આર્યન મેહતા', fatherName: 'દીપક મેહતા', address: 'રાજકોટ', phone: '9876543216' },
        { rollNo: '008', name: 'પૂજા ત્રિવેદી', fatherName: 'મનોજ ત્રિવેદી', address: 'વડોદરા', phone: '9876543217' }
      ],
      'std3-g': [
        { rollNo: '001', name: 'કિરણ પટેલ', fatherName: 'નિલેશ પટેલ', address: 'અમદાવાદ', phone: '9876543220' },
        { rollNo: '002', name: 'હર્ષ શાહ', fatherName: 'જયેશ શાહ', address: 'સુરત', phone: '9876543221' },
        { rollNo: '003', name: 'અનિતા દવે', fatherName: 'રમેશ દવે', address: 'રાજકોટ', phone: '9876543222' }
      ],
      'std4-e': [
        { rollNo: '001', name: 'Rohit Kumar', fatherName: 'Sunil Kumar', address: 'Ahmedabad', phone: '9876543230' },
        { rollNo: '002', name: 'Sneha Patel', fatherName: 'Rakesh Patel', address: 'Surat', phone: '9876543231' },
        { rollNo: '003', name: 'Arjun Singh', fatherName: 'Vikram Singh', address: 'Rajkot', phone: '9876543232' },
        { rollNo: '004', name: 'Kavya Sharma', fatherName: 'Manoj Sharma', address: 'Vadodara', phone: '9876543233' }
      ]
    }
  };

  const grades = ['A+', 'A', 'B+', 'B', 'C+', 'C', 'D', 'F'];

  // Load students data when standard changes
  useEffect(() => {
    loadStudentsData();
    // Set max marks based on exam type
    const examType = mockData.examTypes.find(e => e.id === selectedExamType);
    setMaxMarks(examType?.maxMarks || 100);
  }, [selectedStandard, selectedExamType]);

  const loadStudentsData = async () => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const students = mockData.students[selectedStandard] || [];
    setStudentsData(students);
    setMarksData({});
    setLoading(false);
  };

  const handleMarkChange = (rollNo, value) => {
    if (markingSystem === 'marks') {
      // Validate marks
      const numValue = parseFloat(value);
      if (value === '' || (numValue >= 0 && numValue <= maxMarks)) {
        setMarksData(prev => ({
          ...prev,
          [rollNo]: value
        }));
      }
    } else {
      // For grades
      setMarksData(prev => ({
        ...prev,
        [rollNo]: value
      }));
    }
  };

  const calculateGrade = (marks) => {
    const percentage = (marks / maxMarks) * 100;
    if (percentage >= 90) return 'A+';
    if (percentage >= 80) return 'A';
    if (percentage >= 70) return 'B+';
    if (percentage >= 60) return 'B';
    if (percentage >= 50) return 'C+';
    if (percentage >= 40) return 'C';
    if (percentage >= 33) return 'D';
    return 'F';
  };

  const getAvailableStandards = () => {
    return mockData.standards[selectedMedium] || [];
  };

  const getAvailableSubjects = () => {
    const standard = getAvailableStandards().find(s => s.id === selectedStandard);
    return standard?.subjects || [];
  };

  const handleSave = async () => {
    setLoading(true);
    setSaveStatus('Saving marks...');
    
    const dataToSave = {
      medium: selectedMedium,
      standard: selectedStandard,
      subject: selectedSubject,
      examType: selectedExamType,
      markingSystem: markingSystem,
      maxMarks: maxMarks,
      marks: marksData,
      students: studentsData,
      submittedAt: new Date().toISOString()
    };
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    console.log('Saving marks data:', JSON.stringify(dataToSave, null, 2));
    setSaveStatus('Marks saved successfully!');
    setLoading(false);
    
    setTimeout(() => setSaveStatus(''), 3000);
  };

  const exportData = () => {
    const dataToExport = {
      examInfo: {
        medium: mockData.mediums.find(m => m.id === selectedMedium)?.name,
        standard: getAvailableStandards().find(s => s.id === selectedStandard)?.name,
        subject: selectedSubject,
        examType: mockData.examTypes.find(e => e.id === selectedExamType)?.name,
        maxMarks: maxMarks,
        markingSystem: markingSystem
      },
      studentsMarks: studentsData.map(student => ({
        ...student,
        marks: marksData[student.rollNo] || '',
        grade: markingSystem === 'marks' && marksData[student.rollNo] 
          ? calculateGrade(parseFloat(marksData[student.rollNo])) 
          : marksData[student.rollNo] || ''
      }))
    };
    
    console.log('Exported data:', JSON.stringify(dataToExport, null, 2));
    alert('Data exported to console. Check browser console for details.');
  };

  return (
    <div className="p-6 max-w-7xl mx-auto bg-white">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-6">
          <GraduationCap className="w-8 h-8 text-purple-600" />
          <h1 className="text-3xl font-bold text-gray-800">Student Marks Entry</h1>
        </div>
        
        {/* Exam Information Display */}
        <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-6 mb-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="font-semibold text-gray-600">Medium:</span>
              <p className="text-lg font-bold text-purple-700">
                {mockData.mediums.find(m => m.id === selectedMedium)?.name}
              </p>
            </div>
            <div>
              <span className="font-semibold text-gray-600">Standard:</span>
              <p className="text-lg font-bold text-purple-700">
                {getAvailableStandards().find(s => s.id === selectedStandard)?.name}
              </p>
            </div>
            <div>
              <span className="font-semibold text-gray-600">Subject:</span>
              <p className="text-lg font-bold text-purple-700">{selectedSubject}</p>
            </div>
            <div>
              <span className="font-semibold text-gray-600">Exam Type:</span>
              <p className="text-lg font-bold text-purple-700">
                {mockData.examTypes.find(e => e.id === selectedExamType)?.name}
              </p>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Medium</label>
            <select
              value={selectedMedium}
              onChange={(e) => setSelectedMedium(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              {mockData.mediums.map(medium => (
                <option key={medium.id} value={medium.id}>{medium.name}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Standard</label>
            <select
              value={selectedStandard}
              onChange={(e) => setSelectedStandard(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              {getAvailableStandards().map(standard => (
                <option key={standard.id} value={standard.id}>{standard.name}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Subject</label>
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              {getAvailableSubjects().map(subject => (
                <option key={subject} value={subject}>{subject}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Exam Type</label>
            <select
              value={selectedExamType}
              onChange={(e) => setSelectedExamType(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              {mockData.examTypes.map(exam => (
                <option key={exam.id} value={exam.id}>{exam.name}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Marking System</label>
            <select
              value={markingSystem}
              onChange={(e) => setMarkingSystem(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="marks">Numerical Marks</option>
              <option value="grades">Letter Grades</option>
            </select>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mb-6">
          <button
            onClick={handleSave}
            disabled={loading}
            className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2 transition-colors disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {loading ? 'Saving...' : 'Save Marks'}
          </button>
          <button
            onClick={exportData}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2 transition-colors"
          >
            <Download className="w-4 h-4" />
            Export Data
          </button>
        </div>

        {saveStatus && (
          <Alert className="mb-6">
            <CheckCircle className="w-4 h-4" />
            <AlertDescription className="text-green-700">{saveStatus}</AlertDescription>
          </Alert>
        )}
      </div>

      {/* Marks Entry Table */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-4">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <Users className="w-5 h-5" />
            Student Marks Entry - Max Marks: {maxMarks}
          </h2>
        </div>
        
        {loading ? (
          <div className="text-center py-8">
            <div className="w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Loading students...</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Roll No.
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Student Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Father's Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Address
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Phone
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    {markingSystem === 'marks' ? `Marks (/${maxMarks})` : 'Grade'}
                  </th>
                  {markingSystem === 'marks' && (
                    <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Grade
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {studentsData.map((student, index) => (
                  <tr key={student.rollNo} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">
                      {student.rollNo}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-semibold text-gray-900">{student.name}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {student.fatherName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {student.address}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {student.phone}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      {markingSystem === 'marks' ? (
                        <input
                          type="number"
                          min="0"
                          max={maxMarks}
                          value={marksData[student.rollNo] || ''}
                          onChange={(e) => handleMarkChange(student.rollNo, e.target.value)}
                          className="w-20 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-purple-500 focus:border-transparent text-center"
                          placeholder="0"
                        />
                      ) : (
                        <select
                          value={marksData[student.rollNo] || ''}
                          onChange={(e) => handleMarkChange(student.rollNo, e.target.value)}
                          className="p-2 border border-gray-300 rounded focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        >
                          <option value="">Select Grade</option>
                          {grades.map(grade => (
                            <option key={grade} value={grade}>{grade}</option>
                          ))}
                        </select>
                      )}
                    </td>
                    {markingSystem === 'marks' && (
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          marksData[student.rollNo] 
                            ? calculateGrade(parseFloat(marksData[student.rollNo])).startsWith('A') 
                              ? 'bg-green-100 text-green-800'
                              : calculateGrade(parseFloat(marksData[student.rollNo])).startsWith('B')
                              ? 'bg-blue-100 text-blue-800'
                              : calculateGrade(parseFloat(marksData[student.rollNo])).startsWith('C')
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-red-100 text-red-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          {marksData[student.rollNo] ? calculateGrade(parseFloat(marksData[student.rollNo])) : '-'}
                        </span>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        
        {studentsData.length === 0 && !loading && (
          <div className="text-center py-8 text-gray-500">
            <Users className="w-12 h-12 mx-auto mb-4 text-gray-400" />
            <p>No students found for selected standard.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentMarksEntry;