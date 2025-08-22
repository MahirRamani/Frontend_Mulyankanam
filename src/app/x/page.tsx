"use client"
import React, { useState, useEffect } from 'react';
import { UserPlus, Save, Edit3, Trash2, Search, Users, BookOpen, Plus, Download, Upload } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

const StudentDataEntry = () => {
  const [selectedMedium, setSelectedMedium] = useState('gujarati');
  const [selectedStandard, setSelectedStandard] = useState('std4-g');
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [saveStatus, setSaveStatus] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  // Form state for new/edit student
  const [studentForm, setStudentForm] = useState({
    grNo: '',
    rollNo: '',
    name: '',
    fatherName: '',
    motherName: '',
    dob: '',
    gender: '',
    address: '',
    phone: '',
    emergencyContact: '',
    bloodGroup: '',
    religion: '',
    caste: '',
    admissionDate: '',
    previousSchool: '',
    aadharNo: '',
    familyIncome: ''
  });

  const [errors, setErrors] = useState({});

  // Mock Data
  const mockData = {
    mediums: [
      { id: 'gujarati', name: 'Gujarati' },
      { id: 'english', name: 'English' },
      { id: 'hindi', name: 'Hindi' }
    ],
    standards: {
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
    existingStudents: {
      'std4-g': [
        {
          id: 1, grNo: 'GR001', rollNo: '001', name: 'અમિત પટેલ', fatherName: 'રામેશ પટેલ',
          motherName: 'ગીતા પટેલ', dob: '2015-05-15', gender: 'Male', address: 'અમદાવાદ, ગુજરાત',
          phone: '9876543210', emergencyContact: '9876543211', bloodGroup: 'B+', religion: 'Hindu',
          caste: 'General', admissionDate: '2023-06-15', previousSchool: 'ABC Primary School',
          aadharNo: '1234-5678-9012', familyIncome: '₹5,00,000'
        },
        {
          id: 2, grNo: 'GR002', rollNo: '002', name: 'પ્રિયા શર્મા', fatherName: 'સુરેશ શર્મા',
          motherName: 'સુનીતા શર્મા', dob: '2015-03-22', gender: 'Female', address: 'સુરત, ગુજરાત',
          phone: '9876543212', emergencyContact: '9876543213', bloodGroup: 'A+', religion: 'Hindu',
          caste: 'OBC', admissionDate: '2023-06-15', previousSchool: 'XYZ Kindergarten',
          aadharNo: '2345-6789-0123', familyIncome: '₹3,50,000'
        }
      ]
    }
  };

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  const religions = ['Hindu', 'Muslim', 'Christian', 'Sikh', 'Buddhist', 'Jain', 'Other'];
  const castes = ['General', 'OBC', 'SC', 'ST', 'EWS'];
  const genders = ['Male', 'Female', 'Other'];

  // Load students when standard changes
  useEffect(() => {
    loadStudents();
  }, [selectedStandard]);

  const loadStudents = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const existingStudents = mockData.existingStudents[selectedStandard] || [];
    setStudents(existingStudents);
    setLoading(false);
  };

  const getAvailableStandards = () => {
    return mockData.standards[selectedMedium] || [];
  };

  const resetForm = () => {
    setStudentForm({
      grNo: '',
      rollNo: '',
      name: '',
      fatherName: '',
      motherName: '',
      dob: '',
      gender: '',
      address: '',
      phone: '',
      emergencyContact: '',
      bloodGroup: '',
      religion: '',
      caste: '',
      admissionDate: '',
      previousSchool: '',
      aadharNo: '',
      familyIncome: ''
    });
    setErrors({});
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!studentForm.grNo.trim()) newErrors.grNo = 'GR Number is required';
    if (!studentForm.rollNo.trim()) newErrors.rollNo = 'Roll Number is required';
    if (!studentForm.name.trim()) newErrors.name = 'Student Name is required';
    if (!studentForm.fatherName.trim()) newErrors.fatherName = 'Father Name is required';
    if (!studentForm.dob) newErrors.dob = 'Date of Birth is required';
    if (!studentForm.gender) newErrors.gender = 'Gender is required';
    if (!studentForm.phone.trim()) newErrors.phone = 'Phone Number is required';
    else if (!/^\d{10}$/.test(studentForm.phone.replace(/[^\d]/g, ''))) {
      newErrors.phone = 'Phone number must be 10 digits';
    }

    // Check for duplicate GR No and Roll No
    const existingGrNo = students.find(s => s.grNo === studentForm.grNo.trim() && s.id !== editingStudent?.id);
    const existingRollNo = students.find(s => s.rollNo === studentForm.rollNo.trim() && s.id !== editingStudent?.id);
    
    if (existingGrNo) newErrors.grNo = 'GR Number already exists';
    if (existingRollNo) newErrors.rollNo = 'Roll Number already exists';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setLoading(true);
    setSaveStatus('Saving student data...');

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (editingStudent) {
      // Update existing student
      const updatedStudents = students.map(student => 
        student.id === editingStudent.id 
          ? { ...studentForm, id: editingStudent.id }
          : student
      );
      setStudents(updatedStudents);
      setSaveStatus('Student updated successfully!');
    } else {
      // Add new student
      const newStudent = {
        ...studentForm,
        id: Date.now() // Simple ID generation
      };
      setStudents([...students, newStudent]);
      setSaveStatus('Student added successfully!');
    }

    setLoading(false);
    setShowAddForm(false);
    setEditingStudent(null);
    resetForm();

    setTimeout(() => setSaveStatus(''), 3000);
  };

  const handleEdit = (student) => {
    setStudentForm(student);
    setEditingStudent(student);
    setShowAddForm(true);
  };

  const handleDelete = async (studentId) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setStudents(students.filter(s => s.id !== studentId));
      setSaveStatus('Student deleted successfully!');
      setLoading(false);
      
      setTimeout(() => setSaveStatus(''), 3000);
    }
  };

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.grNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.rollNo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const exportStudents = () => {
    const dataToExport = {
      medium: mockData.mediums.find(m => m.id === selectedMedium)?.name,
      standard: getAvailableStandards().find(s => s.id === selectedStandard)?.name,
      totalStudents: students.length,
      students: students,
      exportedAt: new Date().toISOString()
    };
    
    console.log('Students data exported:', JSON.stringify(dataToExport, null, 2));
    alert('Student data exported to console. Check browser console for details.');
  };

  return (
    <div className="p-6 max-w-7xl mx-auto bg-white">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Users className="w-8 h-8 text-indigo-600" />
            <h1 className="text-3xl font-bold text-gray-800">Student Data Entry</h1>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => {
                setShowAddForm(true);
                setEditingStudent(null);
                resetForm();
              }}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 flex items-center gap-2 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Student
            </button>
            <button
              onClick={exportStudents}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2 transition-colors"
            >
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
        </div>

        {/* Selection Controls */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Medium</label>
            <select
              value={selectedMedium}
              onChange={(e) => setSelectedMedium(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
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
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            >
              {getAvailableStandards().map(standard => (
                <option key={standard.id} value={standard.id}>{standard.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Search Students</label>
            <div className="relative">
              <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, GR No, or Roll No"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {saveStatus && (
          <Alert className="mb-6">
            <AlertDescription className="text-green-700">{saveStatus}</AlertDescription>
          </Alert>
        )}
      </div>

      {/* Add/Edit Form */}
      {showAddForm && (
        <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-800">
              {editingStudent ? 'Edit Student' : 'Add New Student'}
            </h2>
            <button
              onClick={() => {
                setShowAddForm(false);
                setEditingStudent(null);
                resetForm();
              }}
              className="text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">GR Number *</label>
              <input
                type="text"
                value={studentForm.grNo}
                onChange={(e) => setStudentForm({...studentForm, grNo: e.target.value})}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${errors.grNo ? 'border-red-500' : 'border-gray-300'}`}
                placeholder="Enter GR Number"
              />
              {errors.grNo && <p className="text-red-500 text-xs mt-1">{errors.grNo}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Roll Number *</label>
              <input
                type="text"
                value={studentForm.rollNo}
                onChange={(e) => setStudentForm({...studentForm, rollNo: e.target.value})}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${errors.rollNo ? 'border-red-500' : 'border-gray-300'}`}
                placeholder="Enter Roll Number"
              />
              {errors.rollNo && <p className="text-red-500 text-xs mt-1">{errors.rollNo}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Student Name *</label>
              <input
                type="text"
                value={studentForm.name}
                onChange={(e) => setStudentForm({...studentForm, name: e.target.value})}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
                placeholder="Enter Student Name"
              />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Father Name *</label>
              <input
                type="text"
                value={studentForm.fatherName}
                onChange={(e) => setStudentForm({...studentForm, fatherName: e.target.value})}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${errors.fatherName ? 'border-red-500' : 'border-gray-300'}`}
                placeholder="Enter Father Name"
              />
              {errors.fatherName && <p className="text-red-500 text-xs mt-1">{errors.fatherName}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Mother Name</label>
              <input
                type="text"
                value={studentForm.motherName}
                onChange={(e) => setStudentForm({...studentForm, motherName: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="Enter Mother Name"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Date of Birth *</label>
              <input
                type="date"
                value={studentForm.dob}
                onChange={(e) => setStudentForm({...studentForm, dob: e.target.value})}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${errors.dob ? 'border-red-500' : 'border-gray-300'}`}
              />
              {errors.dob && <p className="text-red-500 text-xs mt-1">{errors.dob}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Gender *</label>
              <select
                value={studentForm.gender}
                onChange={(e) => setStudentForm({...studentForm, gender: e.target.value})}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${errors.gender ? 'border-red-500' : 'border-gray-300'}`}
              >
                <option value="">Select Gender</option>
                {genders.map(gender => (
                  <option key={gender} value={gender}>{gender}</option>
                ))}
              </select>
              {errors.gender && <p className="text-red-500 text-xs mt-1">{errors.gender}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number *</label>
              <input
                type="tel"
                value={studentForm.phone}
                onChange={(e) => setStudentForm({...studentForm, phone: e.target.value})}
                className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${errors.phone ? 'border-red-500' : 'border-gray-300'}`}
                placeholder="Enter Phone Number"
              />
              {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Emergency Contact</label>
              <input
                type="tel"
                value={studentForm.emergencyContact}
                onChange={(e) => setStudentForm({...studentForm, emergencyContact: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="Enter Emergency Contact"
              />
            </div>

            <div className="md:col-span-3">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Address</label>
              <textarea
                value={studentForm.address}
                onChange={(e) => setStudentForm({...studentForm, address: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                rows="2"
                placeholder="Enter Address"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Blood Group</label>
              <select
                value={studentForm.bloodGroup}
                onChange={(e) => setStudentForm({...studentForm, bloodGroup: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="">Select Blood Group</option>
                {bloodGroups.map(group => (
                  <option key={group} value={group}>{group}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Religion</label>
              <select
                value={studentForm.religion}
                onChange={(e) => setStudentForm({...studentForm, religion: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="">Select Religion</option>
                {religions.map(religion => (
                  <option key={religion} value={religion}>{religion}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Caste</label>
              <select
                value={studentForm.caste}
                onChange={(e) => setStudentForm({...studentForm, caste: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="">Select Caste</option>
                {castes.map(caste => (
                  <option key={caste} value={caste}>{caste}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Admission Date</label>
              <input
                type="date"
                value={studentForm.admissionDate}
                onChange={(e) => setStudentForm({...studentForm, admissionDate: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Previous School</label>
              <input
                type="text"
                value={studentForm.previousSchool}
                onChange={(e) => setStudentForm({...studentForm, previousSchool: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="Enter Previous School"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Aadhar Number</label>
              <input
                type="text"
                value={studentForm.aadharNo}
                onChange={(e) => setStudentForm({...studentForm, aadharNo: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="XXXX-XXXX-XXXX"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Family Income</label>
              <input
                type="text"
                value={studentForm.familyIncome}
                onChange={(e) => setStudentForm({...studentForm, familyIncome: e.target.value})}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="Enter Family Income"
              />
            </div>

            <div className="md:col-span-3 flex gap-4 pt-4">
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 flex items-center gap-2 transition-colors disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                {loading ? 'Saving...' : editingStudent ? 'Update Student' : 'Add Student'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowAddForm(false);
                  setEditingStudent(null);
                  resetForm();
                }}
                className="px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Students List */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-4">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <BookOpen className="w-5 h-5" />
            Students List ({filteredStudents.length})
          </h2>
        </div>

        {loading ? (
          <div className="text-center py-8">
            <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Loading students...</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">GR No</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Roll No</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Father Name</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">DOB</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Phone</th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredStudents.map((student, index) => (
                  <tr key={student.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-indigo-600">
                      {student.grNo}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                      {student.rollNo}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {student.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {student.fatherName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {student.dob ? new Date(student.dob).toLocaleDateString() : '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {student.phone}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-center">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => handleEdit(student)}
                          className="p-2 text-blue-600 hover:bg-blue-100 rounded-full transition-colors"
                          title="Edit Student"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(student.id)}
                          className="p-2 text-red-600 hover:bg-red-100 rounded-full transition-colors"
                          title="Delete Student"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        
        {filteredStudents.length === 0 && !loading && (
          <div className="text-center py-8 text-gray-500">
            <Users className="w-12 h-12 mx-auto mb-4 text-gray-400" />
            <p>No students found for selected criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDataEntry;