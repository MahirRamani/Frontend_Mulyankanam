"use client"
import React, { useState, useEffect } from 'react';
import { GraduationCap, Save, Edit3, Trash2, Search, Users, UserPlus, Plus, Download, Phone, Mail, MapPin, Calendar } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

const TeacherRegistration = () => {
  const [teachers, setTeachers] = useState([]);
  const [editingTeacher, setEditingTeacher] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [saveStatus, setSaveStatus] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  // Form state for new/edit teacher
  const [teacherForm, setTeacherForm] = useState({
    teacherId: '',
    name: '',
    email: '',
    phone: '',
    alternatePhone: '',
    dob: '',
    gender: '',
    dateOfJoining: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    aadharNo: '',
    panNo: '',
    emergencyContact: '',
    emergencyContactName: '',
    bloodGroup: '',
    maritalStatus: '',
    qualification: '',
    specialization: '',
    experience: '',
    previousSchool: '',
    salary: '',
    accountNo: '',
    ifscCode: '',
    subjects: [],
    standards: [],
    designation: '',
    department: '',
    employeeType: '',
    status: 'Active'
  });

  const [errors, setErrors] = useState({});

  // Mock Data
  const mockTeachers = [
    {
      id: 1,
      teacherId: 'TCH001',
      name: 'Dr. રમેશ પટેલ',
      email: 'ramesh.patel@school.edu',
      phone: '9876543210',
      alternatePhone: '9876543211',
      dob: '1980-05-15',
      gender: 'Male',
      dateOfJoining: '2015-06-01',
      address: '123, વિજય નગર',
      city: 'અમદાવાદ',
      state: 'Gujarat',
      pincode: '380001',
      aadharNo: '1234-5678-9012',
      panNo: 'ABCDE1234F',
      emergencyContact: '9876543212',
      emergencyContactName: 'ગીતા પટેલ',
      bloodGroup: 'B+',
      maritalStatus: 'Married',
      qualification: 'M.A., B.Ed.',
      specialization: 'Mathematics',
      experience: '8',
      previousSchool: 'ABC High School',
      salary: '₹45,000',
      accountNo: '1234567890',
      ifscCode: 'SBIN0001234',
      subjects: ['Mathematics', 'Physics'],
      standards: ['Standard 9', 'Standard 10'],
      designation: 'Senior Teacher',
      department: 'Science',
      employeeType: 'Permanent',
      status: 'Active'
    },
    {
      id: 2,
      teacherId: 'TCH002',
      name: 'Dr. પ્રિયા શાહ',
      email: 'priya.shah@school.edu',
      phone: '9876543213',
      alternatePhone: '9876543214',
      dob: '1985-08-22',
      gender: 'Female',
      dateOfJoining: '2018-04-15',
      address: '456, સેટેલાઈટ',
      city: 'અમદાવાદ',
      state: 'Gujarat',
      pincode: '380015',
      aadharNo: '5678-9012-3456',
      panNo: 'FGHIJ5678K',
      emergencyContact: '9876543215',
      emergencyContactName: 'રાજેશ શાહ',
      bloodGroup: 'A+',
      maritalStatus: 'Single',
      qualification: 'M.Sc., B.Ed.',
      specialization: 'Chemistry',
      experience: '5',
      previousSchool: 'XYZ School',
      salary: '₹42,000',
      accountNo: '0987654321',
      ifscCode: 'HDFC0001234',
      subjects: ['Chemistry', 'Science'],
      standards: ['Standard 8', 'Standard 9', 'Standard 10'],
      designation: 'Teacher',
      department: 'Science',
      employeeType: 'Permanent',
      status: 'Active'
    }
  ];

  const dropdownData = {
    genders: ['Male', 'Female', 'Other'],
    bloodGroups: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
    maritalStatus: ['Single', 'Married', 'Divorced', 'Widowed'],
    qualifications: [
      'B.A.', 'B.Sc.', 'B.Com.', 'B.Ed.', 'M.A.', 'M.Sc.', 'M.Com.', 'M.Ed.',
      'Ph.D.', 'Diploma', 'B.Tech.', 'M.Tech.', 'MBA', 'Other'
    ],
    subjects: [
      'Gujarati', 'English', 'Hindi', 'Mathematics', 'Science', 'Physics',
      'Chemistry', 'Biology', 'Social Studies', 'History', 'Geography',
      'Economics', 'Computer Science', 'Physical Education', 'Art', 'Music'
    ],
    standards: [
      'Nursery', 'KG-1', 'KG-2', 'Standard 1', 'Standard 2', 'Standard 3',
      'Standard 4', 'Standard 5', 'Standard 6', 'Standard 7', 'Standard 8',
      'Standard 9', 'Standard 10', 'Standard 11', 'Standard 12'
    ],
    designations: [
      'Principal', 'Vice Principal', 'Head Teacher', 'Senior Teacher',
      'Teacher', 'Assistant Teacher', 'PRT', 'TGT', 'PGT', 'Lab Assistant',
      'Sports Teacher', 'Music Teacher', 'Art Teacher'
    ],
    departments: [
      'Primary', 'Secondary', 'Higher Secondary', 'Science', 'Commerce',
      'Arts', 'Administration', 'Sports', 'Library'
    ],
    employeeTypes: ['Permanent', 'Contract', 'Temporary', 'Part-time'],
    statuses: ['Active', 'Inactive', 'On Leave', 'Resigned', 'Terminated'],
    states: [
      'Gujarat', 'Maharashtra', 'Rajasthan', 'Madhya Pradesh', 'Karnataka',
      'Tamil Nadu', 'Uttar Pradesh', 'Bihar', 'West Bengal', 'Other'
    ]
  };

  // Load teachers on component mount
  useEffect(() => {
    loadTeachers();
  }, []);

  const loadTeachers = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    setTeachers(mockTeachers);
    setLoading(false);
  };

  const resetForm = () => {
    setTeacherForm({
      teacherId: '',
      name: '',
      email: '',
      phone: '',
      alternatePhone: '',
      dob: '',
      gender: '',
      dateOfJoining: '',
      address: '',
      city: '',
      state: '',
      pincode: '',
      aadharNo: '',
      panNo: '',
      emergencyContact: '',
      emergencyContactName: '',
      bloodGroup: '',
      maritalStatus: '',
      qualification: '',
      specialization: '',
      experience: '',
      previousSchool: '',
      salary: '',
      accountNo: '',
      ifscCode: '',
      subjects: [],
      standards: [],
      designation: '',
      department: '',
      employeeType: '',
      status: 'Active'
    });
    setErrors({});
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!teacherForm.teacherId.trim()) newErrors.teacherId = 'Teacher ID is required';
    if (!teacherForm.name.trim()) newErrors.name = 'Teacher Name is required';
    if (!teacherForm.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(teacherForm.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!teacherForm.phone.trim()) newErrors.phone = 'Phone Number is required';
    else if (!/^\d{10}$/.test(teacherForm.phone.replace(/[^\d]/g, ''))) {
      newErrors.phone = 'Phone number must be 10 digits';
    }
    if (!teacherForm.dob) newErrors.dob = 'Date of Birth is required';
    if (!teacherForm.gender) newErrors.gender = 'Gender is required';
    if (!teacherForm.dateOfJoining) newErrors.dateOfJoining = 'Date of Joining is required';
    if (!teacherForm.qualification.trim()) newErrors.qualification = 'Qualification is required';
    if (!teacherForm.designation) newErrors.designation = 'Designation is required';

    // Check for duplicate Teacher ID and Email
    const existingId = teachers.find(t => t.teacherId === teacherForm.teacherId.trim() && t.id !== editingTeacher?.id);
    const existingEmail = teachers.find(t => t.email === teacherForm.email.trim() && t.id !== editingTeacher?.id);
    
    if (existingId) newErrors.teacherId = 'Teacher ID already exists';
    if (existingEmail) newErrors.email = 'Email already exists';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setLoading(true);
    setSaveStatus('Saving teacher data...');

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (editingTeacher) {
      // Update existing teacher
      const updatedTeachers = teachers.map(teacher => 
        teacher.id === editingTeacher.id 
          ? { ...teacherForm, id: editingTeacher.id }
          : teacher
      );
      setTeachers(updatedTeachers);
      setSaveStatus('Teacher updated successfully!');
    } else {
      // Add new teacher
      const newTeacher = {
        ...teacherForm,
        id: Date.now() // Simple ID generation
      };
      setTeachers([...teachers, newTeacher]);
      setSaveStatus('Teacher registered successfully!');
    }

    setLoading(false);
    setShowAddForm(false);
    setEditingTeacher(null);
    resetForm();

    setTimeout(() => setSaveStatus(''), 3000);
  };

  const handleEdit = (teacher) => {
    setTeacherForm(teacher);
    setEditingTeacher(teacher);
    setShowAddForm(true);
  };

  const handleDelete = async (teacherId) => {
    if (window.confirm('Are you sure you want to delete this teacher record?')) {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setTeachers(teachers.filter(t => t.id !== teacherId));
      setSaveStatus('Teacher deleted successfully!');
      setLoading(false);
      
      setTimeout(() => setSaveStatus(''), 3000);
    }
  };

  const handleMultiSelect = (field, value) => {
    const currentValues = teacherForm[field] || [];
    const updatedValues = currentValues.includes(value)
      ? currentValues.filter(v => v !== value)
      : [...currentValues, value];
    
    setTeacherForm({ ...teacherForm, [field]: updatedValues });
  };

  const filteredTeachers = teachers.filter(teacher =>
    teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    teacher.teacherId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    teacher.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    teacher.designation.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const exportTeachers = () => {
    const dataToExport = {
      totalTeachers: teachers.length,
      teachers: teachers,
      exportedAt: new Date().toISOString()
    };
    
    console.log('Teachers data exported:', JSON.stringify(dataToExport, null, 2));
    alert('Teacher data exported to console. Check browser console for details.');
  };

  return (
    <div className="p-6 max-w-7xl mx-auto bg-gray-50 min-h-screen">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <GraduationCap className="w-8 h-8 text-blue-600" />
            <h1 className="text-3xl font-bold text-gray-800">Teacher Registration System</h1>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => {
                setShowAddForm(true);
                setEditingTeacher(null);
                resetForm();
              }}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Register Teacher
            </button>
            <button
              onClick={exportTeachers}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2 transition-colors"
            >
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative max-w-md">
            <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search teachers by name, ID, email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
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
              {editingTeacher ? 'Edit Teacher' : 'Register New Teacher'}
            </h2>
            <button
              onClick={() => {
                setShowAddForm(false);
                setEditingTeacher(null);
                resetForm();
              }}
              className="text-gray-500 hover:text-gray-700 text-xl font-bold"
            >
              ✕
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Basic Information */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <UserPlus className="w-5 h-5" />
                Basic Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Teacher ID *</label>
                  <input
                    type="text"
                    value={teacherForm.teacherId}
                    onChange={(e) => setTeacherForm({...teacherForm, teacherId: e.target.value})}
                    className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.teacherId ? 'border-red-500' : 'border-gray-300'}`}
                    placeholder="Enter Teacher ID"
                  />
                  {errors.teacherId && <p className="text-red-500 text-xs mt-1">{errors.teacherId}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
                  <input
                    type="text"
                    value={teacherForm.name}
                    onChange={(e) => setTeacherForm({...teacherForm, name: e.target.value})}
                    className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
                    placeholder="Enter Full Name"
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                  <input
                    type="email"
                    value={teacherForm.email}
                    onChange={(e) => setTeacherForm({...teacherForm, email: e.target.value})}
                    className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
                    placeholder="Enter Email Address"
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    value={teacherForm.phone}
                    onChange={(e) => setTeacherForm({...teacherForm, phone: e.target.value})}
                    className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.phone ? 'border-red-500' : 'border-gray-300'}`}
                    placeholder="Enter Phone Number"
                  />
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Alternate Phone</label>
                  <input
                    type="tel"
                    value={teacherForm.alternatePhone}
                    onChange={(e) => setTeacherForm({...teacherForm, alternatePhone: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter Alternate Phone"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Date of Birth *</label>
                  <input
                    type="date"
                    value={teacherForm.dob}
                    onChange={(e) => setTeacherForm({...teacherForm, dob: e.target.value})}
                    className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.dob ? 'border-red-500' : 'border-gray-300'}`}
                  />
                  {errors.dob && <p className="text-red-500 text-xs mt-1">{errors.dob}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Gender *</label>
                  <select
                    value={teacherForm.gender}
                    onChange={(e) => setTeacherForm({...teacherForm, gender: e.target.value})}
                    className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.gender ? 'border-red-500' : 'border-gray-300'}`}
                  >
                    <option value="">Select Gender</option>
                    {dropdownData.genders.map(gender => (
                      <option key={gender} value={gender}>{gender}</option>
                    ))}
                  </select>
                  {errors.gender && <p className="text-red-500 text-xs mt-1">{errors.gender}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Date of Joining *</label>
                  <input
                    type="date"
                    value={teacherForm.dateOfJoining}
                    onChange={(e) => setTeacherForm({...teacherForm, dateOfJoining: e.target.value})}
                    className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.dateOfJoining ? 'border-red-500' : 'border-gray-300'}`}
                  />
                  {errors.dateOfJoining && <p className="text-red-500 text-xs mt-1">{errors.dateOfJoining}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Blood Group</label>
                  <select
                    value={teacherForm.bloodGroup}
                    onChange={(e) => setTeacherForm({...teacherForm, bloodGroup: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Blood Group</option>
                    {dropdownData.bloodGroups.map(group => (
                      <option key={group} value={group}>{group}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Marital Status</label>
                  <select
                    value={teacherForm.maritalStatus}
                    onChange={(e) => setTeacherForm({...teacherForm, maritalStatus: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Status</option>
                    {dropdownData.maritalStatus.map(status => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Status</label>
                  <select
                    value={teacherForm.status}
                    onChange={(e) => setTeacherForm({...teacherForm, status: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {dropdownData.statuses.map(status => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Address Information */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                Address Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-3">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Address</label>
                  <textarea
                    value={teacherForm.address}
                    onChange={(e) => setTeacherForm({...teacherForm, address: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows="2"
                    placeholder="Enter Complete Address"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">City</label>
                  <input
                    type="text"
                    value={teacherForm.city}
                    onChange={(e) => setTeacherForm({...teacherForm, city: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter City"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">State</label>
                  <select
                    value={teacherForm.state}
                    onChange={(e) => setTeacherForm({...teacherForm, state: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select State</option>
                    {dropdownData.states.map(state => (
                      <option key={state} value={state}>{state}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Pincode</label>
                  <input
                    type="text"
                    value={teacherForm.pincode}
                    onChange={(e) => setTeacherForm({...teacherForm, pincode: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter Pincode"
                  />
                </div>
              </div>
            </div>

            {/* Professional Information */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <GraduationCap className="w-5 h-5" />
                Professional Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Qualification *</label>
                  <input
                    type="text"
                    value={teacherForm.qualification}
                    onChange={(e) => setTeacherForm({...teacherForm, qualification: e.target.value})}
                    className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.qualification ? 'border-red-500' : 'border-gray-300'}`}
                    placeholder="e.g., M.A., B.Ed."
                  />
                  {errors.qualification && <p className="text-red-500 text-xs mt-1">{errors.qualification}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Specialization</label>
                  <input
                    type="text"
                    value={teacherForm.specialization}
                    onChange={(e) => setTeacherForm({...teacherForm, specialization: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter Specialization"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Experience (Years)</label>
                  <input
                    type="number"
                    value={teacherForm.experience}
                    onChange={(e) => setTeacherForm({...teacherForm, experience: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter Years of Experience"
                    min="0"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Designation *</label>
                  <select
                    value={teacherForm.designation}
                    onChange={(e) => setTeacherForm({...teacherForm, designation: e.target.value})}
                    className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.designation ? 'border-red-500' : 'border-gray-300'}`}
                  >
                    <option value="">Select Designation</option>
                    {dropdownData.designations.map(designation => (
                      <option key={designation} value={designation}>{designation}</option>
                    ))}
                  </select>
                  {errors.designation && <p className="text-red-500 text-xs mt-1">{errors.designation}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Department</label>
                  <select
                    value={teacherForm.department}
                    onChange={(e) => setTeacherForm({...teacherForm, department: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Department</option>
                    {dropdownData.departments.map(dept => (
                      <option key={dept} value={dept}>{dept}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Employee Type</label>
                  <select
                    value={teacherForm.employeeType}
                    onChange={(e) => setTeacherForm({...teacherForm, employeeType: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Type</option>
                    {dropdownData.employeeTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Previous School</label>
                  <input
                    type="text"
                    value={teacherForm.previousSchool}
                    onChange={(e) => setTeacherForm({...teacherForm, previousSchool: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter Previous School"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Monthly Salary</label>
                  <input
                    type="text"
                    value={teacherForm.salary}
                    onChange={(e) => setTeacherForm({...teacherForm, salary: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., ₹45,000"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Subjects Teaching</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2 max-h-32 overflow-y-auto border border-gray-300 rounded-lg p-3 bg-gray-50">
                    {dropdownData.subjects.map(subject => (
                      <label key={subject} className="flex items-center gap-2 text-sm">
                        <input
                          type="checkbox"
                          checked={teacherForm.subjects.includes(subject)}
                          onChange={() => handleMultiSelect('subjects', subject)}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        {subject}
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Standards Teaching</label>
                  <div className="max-h-32 overflow-y-auto border border-gray-300 rounded-lg p-3 bg-gray-50">
                    {dropdownData.standards.map(standard => (
                      <label key={standard} className="flex items-center gap-2 text-sm mb-1">
                        <input
                          type="checkbox"
                          checked={teacherForm.standards.includes(standard)}
                          onChange={() => handleMultiSelect('standards', standard)}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        {standard}
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Document Information */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Document & Bank Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Aadhar Number</label>
                  <input
                    type="text"
                    value={teacherForm.aadharNo}
                    onChange={(e) => setTeacherForm({...teacherForm, aadharNo: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="XXXX-XXXX-XXXX"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">PAN Number</label>
                  <input
                    type="text"
                    value={teacherForm.panNo}
                    onChange={(e) => setTeacherForm({...teacherForm, panNo: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="ABCDE1234F"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Account Number</label>
                  <input
                    type="text"
                    value={teacherForm.accountNo}
                    onChange={(e) => setTeacherForm({...teacherForm, accountNo: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter Bank Account Number"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">IFSC Code</label>
                  <input
                    type="text"
                    value={teacherForm.ifscCode}
                    onChange={(e) => setTeacherForm({...teacherForm, ifscCode: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter IFSC Code"
                  />
                </div>
              </div>
            </div>

            {/* Emergency Contact */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <Phone className="w-5 h-5" />
                Emergency Contact
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Emergency Contact Name</label>
                  <input
                    type="text"
                    value={teacherForm.emergencyContactName}
                    onChange={(e) => setTeacherForm({...teacherForm, emergencyContactName: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter Contact Person Name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Emergency Contact Number</label>
                  <input
                    type="tel"
                    value={teacherForm.emergencyContact}
                    onChange={(e) => setTeacherForm({...teacherForm, emergencyContact: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter Emergency Contact Number"
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2 transition-colors disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                {loading ? 'Saving...' : editingTeacher ? 'Update Teacher' : 'Register Teacher'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowAddForm(false);
                  setEditingTeacher(null);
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

      {/* Teachers List */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <Users className="w-5 h-5" />
            Registered Teachers ({filteredTeachers.length})
          </h2>
        </div>

        {loading ? (
          <div className="text-center py-8">
            <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Loading teachers...</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Teacher ID</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Designation</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Department</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Phone</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Joining Date</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredTeachers.map((teacher, index) => (
                  <tr key={teacher.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-blue-600">
                      {teacher.teacherId}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-semibold text-gray-900">{teacher.name}</div>
                      <div className="text-sm text-gray-500">{teacher.email}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {teacher.designation}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {teacher.department}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Phone className="w-3 h-3" />
                        {teacher.phone}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {teacher.dateOfJoining ? new Date(teacher.dateOfJoining).toLocaleDateString() : '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        teacher.status === 'Active' 
                          ? 'bg-green-100 text-green-800'
                          : teacher.status === 'Inactive'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {teacher.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-center">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => handleEdit(teacher)}
                          className="p-2 text-blue-600 hover:bg-blue-100 rounded-full transition-colors"
                          title="Edit Teacher"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(teacher.id)}
                          className="p-2 text-red-600 hover:bg-red-100 rounded-full transition-colors"
                          title="Delete Teacher"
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
        
        {filteredTeachers.length === 0 && !loading && (
          <div className="text-center py-8 text-gray-500">
            <GraduationCap className="w-12 h-12 mx-auto mb-4 text-gray-400" />
            <p>No teachers found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TeacherRegistration;