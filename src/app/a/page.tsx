"use client"
import React, { useState, useEffect } from 'react';
import { Users, BookOpen, User, Calendar, BarChart3, Save, Plus, Trash2, Eye } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

// Mock Data
const mockTeachers = [
  { id: 'T001', name: 'Sarah Johnson', email: 'sarah.j@school.edu', experience: 5 },
  { id: 'T002', name: 'Michael Chen', email: 'michael.c@school.edu', experience: 8 },
  { id: 'T003', name: 'Emily Davis', email: 'emily.d@school.edu', experience: 3 },
  { id: 'T004', name: 'Robert Wilson', email: 'robert.w@school.edu', experience: 10 },
  { id: 'T005', name: 'Lisa Anderson', email: 'lisa.a@school.edu', experience: 6 },
  { id: 'T006', name: 'David Brown', email: 'david.b@school.edu', experience: 4 },
];

const mockClasses = [
  { id: 'C001', standard: '1st Grade', section: 'A', capacity: 30 },
  { id: 'C002', standard: '1st Grade', section: 'B', capacity: 28 },
  { id: 'C003', standard: '2nd Grade', section: 'A', capacity: 32 },
  { id: 'C004', standard: '2nd Grade', section: 'B', capacity: 30 },
  { id: 'C005', standard: '3rd Grade', section: 'A', capacity: 35 },
  { id: 'C006', standard: '3rd Grade', section: 'B', capacity: 33 },
];

const mockSubjects = {
  '1st Grade': ['Mathematics', 'English', 'Science', 'Art', 'Physical Education'],
  '2nd Grade': ['Mathematics', 'English', 'Science', 'Social Studies', 'Art', 'Physical Education'],
  '3rd Grade': ['Mathematics', 'English', 'Science', 'Social Studies', 'Art', 'Music', 'Physical Education'],
};

const mockClassTeacherAssignments = [
  { classId: 'C001', teacherId: 'T001' },
  { classId: 'C003', teacherId: 'T002' },
];

const mockSubjectAssignments = [
  { teacherId: 'T001', standard: '1st Grade', subjects: ['Mathematics', 'Science'] },
  { teacherId: 'T002', standard: '2nd Grade', subjects: ['English', 'Social Studies'] },
  { teacherId: 'T003', standard: '1st Grade', subjects: ['English', 'Art'] },
  { teacherId: 'T004', standard: '3rd Grade', subjects: ['Mathematics', 'Science', 'Music'] },
];

// Mock API Functions
const mockAPI = {
  getTeachers: () => Promise.resolve(mockTeachers),
  getClasses: () => Promise.resolve(mockClasses),
  getSubjects: () => Promise.resolve(mockSubjects),
  getClassTeacherAssignments: () => Promise.resolve(mockClassTeacherAssignments),
  getSubjectAssignments: () => Promise.resolve(mockSubjectAssignments),
  
  assignClassTeacher: (classId, teacherId) => {
    console.log('API: Assigning class teacher', { classId, teacherId });
    return Promise.resolve({ success: true });
  },
  
  unassignClassTeacher: (classId) => {
    console.log('API: Unassigning class teacher', { classId });
    return Promise.resolve({ success: true });
  },
  
  assignSubjectTeacher: (teacherId, standard, subjects) => {
    console.log('API: Assigning subject teacher', { teacherId, standard, subjects });
    return Promise.resolve({ success: true });
  },
  
  updateSubjectAssignment: (teacherId, standard, subjects) => {
    console.log('API: Updating subject assignment', { teacherId, standard, subjects });
    return Promise.resolve({ success: true });
  }
};

const TeacherAssignmentSystem = () => {
  const [activeTab, setActiveTab] = useState('class-teacher');
  const [teachers, setTeachers] = useState([]);
  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState({});
  const [classTeacherAssignments, setClassTeacherAssignments] = useState([]);
  const [subjectAssignments, setSubjectAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [alert, setAlert] = useState(null);
  
  // Class Teacher Assignment State
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedTeacher, setSelectedTeacher] = useState('');
  
  // Subject Assignment State
  const [selectedStandard, setSelectedStandard] = useState('');
  const [subjectTeacherAssignments, setSubjectTeacherAssignments] = useState({});

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [teachersData, classesData, subjectsData, classAssignments, subjectAssignmentsData] = await Promise.all([
        mockAPI.getTeachers(),
        mockAPI.getClasses(),
        mockAPI.getSubjects(),
        mockAPI.getClassTeacherAssignments(),
        mockAPI.getSubjectAssignments()
      ]);
      
      setTeachers(teachersData);
      setClasses(classesData);
      setSubjects(subjectsData);
      setClassTeacherAssignments(classAssignments);
      setSubjectAssignments(subjectAssignmentsData);
      
      if (Object.keys(subjectsData).length > 0) {
        setSelectedStandard(Object.keys(subjectsData)[0]);
      }
    } catch (error) {
      showAlert('Error loading data', 'destructive');
    } finally {
      setLoading(false);
    }
  };

  const showAlert = (message, type = 'default') => {
    setAlert({ message, type });
    setTimeout(() => setAlert(null), 3000);
  };

  const getTeacherWorkload = () => {
    const workload = {};
    teachers.forEach(teacher => {
      workload[teacher.id] = {
        classTeaching: classTeacherAssignments.filter(a => a.teacherId === teacher.id).length,
        subjectTeaching: subjectAssignments
          .filter(a => a.teacherId === teacher.id)
          .reduce((acc, curr) => acc + curr.subjects.length, 0),
        standards: [...new Set(subjectAssignments.filter(a => a.teacherId === teacher.id).map(a => a.standard))].length
      };
    });
    return workload;
  };

  const handleClassTeacherAssignment = async () => {
    if (!selectedClass || !selectedTeacher) {
      showAlert('Please select both class and teacher', 'destructive');
      return;
    }

    // Check if class already has a teacher
    const existingAssignment = classTeacherAssignments.find(a => a.classId === selectedClass);
    if (existingAssignment) {
      showAlert('This class already has a assigned teacher', 'destructive');
      return;
    }

    try {
      await mockAPI.assignClassTeacher(selectedClass, selectedTeacher);
      const newAssignments = [...classTeacherAssignments, { classId: selectedClass, teacherId: selectedTeacher }];
      setClassTeacherAssignments(newAssignments);
      setSelectedClass('');
      setSelectedTeacher('');
      showAlert('Class teacher assigned successfully');
    } catch (error) {
      showAlert('Error assigning class teacher', 'destructive');
    }
  };

  const handleUnassignClassTeacher = async (classId) => {
    try {
      await mockAPI.unassignClassTeacher(classId);
      const newAssignments = classTeacherAssignments.filter(a => a.classId !== classId);
      setClassTeacherAssignments(newAssignments);
      showAlert('Class teacher unassigned successfully');
    } catch (error) {
      showAlert('Error unassigning class teacher', 'destructive');
    }
  };

  const handleSubjectAssignment = (teacherId, subject, isAssigned) => {
    setSubjectTeacherAssignments(prev => {
      const key = `${selectedStandard}-${subject}`;
      const newAssignments = { ...prev };
      
      if (isAssigned) {
        newAssignments[key] = teacherId;
      } else {
        delete newAssignments[key];
      }
      
      return newAssignments;
    });
  };

  const saveSubjectAssignments = async () => {
    try {
      const assignmentsByTeacher = {};
      
      Object.entries(subjectTeacherAssignments).forEach(([key, teacherId]) => {
        const [standard, subject] = key.split('-');
        if (standard === selectedStandard) {
          if (!assignmentsByTeacher[teacherId]) {
            assignmentsByTeacher[teacherId] = [];
          }
          assignmentsByTeacher[teacherId].push(subject);
        }
      });
      
      for (const [teacherId, subjects] of Object.entries(assignmentsByTeacher)) {
        await mockAPI.assignSubjectTeacher(teacherId, selectedStandard, subjects);
      }
      
      // Update local state
      const newSubjectAssignments = subjectAssignments.filter(a => a.standard !== selectedStandard);
      Object.entries(assignmentsByTeacher).forEach(([teacherId, subjects]) => {
        newSubjectAssignments.push({ teacherId, standard: selectedStandard, subjects });
      });
      
      setSubjectAssignments(newSubjectAssignments);
      showAlert('Subject assignments saved successfully');
    } catch (error) {
      showAlert('Error saving subject assignments', 'destructive');
    }
  };

  const getSubjectTeacherAssignmentsForStandard = () => {
    const assignments = {};
    subjectAssignments
      .filter(a => a.standard === selectedStandard)
      .forEach(assignment => {
        assignment.subjects.forEach(subject => {
          assignments[`${selectedStandard}-${subject}`] = assignment.teacherId;
        });
      });
    return { ...assignments, ...subjectTeacherAssignments };
  };

  const workload = getTeacherWorkload();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      {alert && (
        <Alert className={alert.type === 'destructive' ? 'border-red-200 bg-red-50' : 'border-green-200 bg-green-50'}>
          <AlertDescription className={alert.type === 'destructive' ? 'text-red-800' : 'text-green-800'}>
            {alert.message}
          </AlertDescription>
        </Alert>
      )}

      <div className="bg-white rounded-lg shadow-sm border">
        <div className="border-b">
          <nav className="flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab('class-teacher')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'class-teacher'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center space-x-2">
                <Users className="w-4 h-4" />
                <span>Class Teacher Assignment</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('subject-teacher')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'subject-teacher'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center space-x-2">
                <BookOpen className="w-4 h-4" />
                <span>Subject Teacher Assignment</span>
              </div>
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'class-teacher' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Assign Class Teacher</h3>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Select Class
                    </label>
                    <select
                      value={selectedClass}
                      onChange={(e) => setSelectedClass(e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Choose a class...</option>
                      {classes
                        .filter(cls => !classTeacherAssignments.find(a => a.classId === cls.id))
                        .map(cls => (
                          <option key={cls.id} value={cls.id}>
                            {cls.standard} - Section {cls.section}
                          </option>
                        ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Select Teacher
                    </label>
                    <select
                      value={selectedTeacher}
                      onChange={(e) => setSelectedTeacher(e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Choose a teacher...</option>
                      {teachers.map(teacher => (
                        <option key={teacher.id} value={teacher.id}>
                          {teacher.name} ({teacher.id})
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    onClick={handleClassTeacherAssignment}
                    disabled={!selectedClass || !selectedTeacher}
                    className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Assign Class Teacher</span>
                  </button>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Teacher Workload</h3>
                  <div className="space-y-3 max-h-80 overflow-y-auto">
                    {teachers.map(teacher => (
                      <div key={teacher.id} className="bg-gray-50 p-3 rounded-lg">
                        <div className="font-medium text-sm">{teacher.name}</div>
                        <div className="text-xs text-gray-600 mt-1">
                          Classes: {workload[teacher.id]?.classTeaching || 0} | 
                          Subjects: {workload[teacher.id]?.subjectTeaching || 0} | 
                          Standards: {workload[teacher.id]?.standards || 0}
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full" 
                            style={{width: `${Math.min(((workload[teacher.id]?.classTeaching || 0) * 25 + (workload[teacher.id]?.subjectTeaching || 0) * 10), 100)}%`}}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Current Assignments</h3>
                  <div className="space-y-3 max-h-80 overflow-y-auto">
                    {classTeacherAssignments.map(assignment => {
                      const cls = classes.find(c => c.id === assignment.classId);
                      const teacher = teachers.find(t => t.id === assignment.teacherId);
                      return (
                        <div key={assignment.classId} className="bg-green-50 p-3 rounded-lg border border-green-200">
                          <div className="flex justify-between items-start">
                            <div>
                              <div className="font-medium text-sm">
                                {cls?.standard} - Section {cls?.section}
                              </div>
                              <div className="text-xs text-gray-600">
                                Teacher: {teacher?.name}
                              </div>
                            </div>
                            <button
                              onClick={() => handleUnassignClassTeacher(assignment.classId)}
                              className="text-red-600 hover:text-red-800"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                    {classTeacherAssignments.length === 0 && (
                      <div className="text-gray-500 text-sm text-center py-8">
                        No class teacher assignments yet
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'subject-teacher' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Assign Subject Teachers</h3>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Select Standard
                    </label>
                    <select
                      value={selectedStandard}
                      onChange={(e) => setSelectedStandard(e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      {Object.keys(subjects).map(standard => (
                        <option key={standard} value={standard}>
                          {standard}
                        </option>
                      ))}
                    </select>
                  </div>

                  {selectedStandard && subjects[selectedStandard] && (
                    <div className="space-y-3">
                      <h4 className="font-medium text-sm">Subjects for {selectedStandard}</h4>
                      {subjects[selectedStandard].map(subject => (
                        <div key={subject} className="bg-gray-50 p-3 rounded-lg">
                          <div className="font-medium text-sm mb-2">{subject}</div>
                          <select
                            value={getSubjectTeacherAssignmentsForStandard()[`${selectedStandard}-${subject}`] || ''}
                            onChange={(e) => handleSubjectAssignment(e.target.value, subject, e.target.value !== '')}
                            className="w-full p-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          >
                            <option value="">Assign teacher...</option>
                            {teachers.map(teacher => (
                              <option key={teacher.id} value={teacher.id}>
                                {teacher.name}
                              </option>
                            ))}
                          </select>
                        </div>
                      ))}
                      
                      <button
                        onClick={saveSubjectAssignments}
                        className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 flex items-center justify-center space-x-2"
                      >
                        <Save className="w-4 h-4" />
                        <span>Save Assignments</span>
                      </button>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Teacher Subject Workload</h3>
                  <div className="space-y-3 max-h-80 overflow-y-auto">
                    {teachers.map(teacher => {
                      const teacherSubjects = subjectAssignments.filter(a => a.teacherId === teacher.id);
                      const totalSubjects = teacherSubjects.reduce((acc, curr) => acc + curr.subjects.length, 0);
                      const standards = teacherSubjects.map(a => a.standard);
                      
                      return (
                        <div key={teacher.id} className="bg-gray-50 p-3 rounded-lg">
                          <div className="font-medium text-sm">{teacher.name}</div>
                          <div className="text-xs text-gray-600 mt-1">
                            Total Subjects: {totalSubjects} across {standards.length} standards
                          </div>
                          {teacherSubjects.length > 0 && (
                            <div className="mt-2 space-y-1">
                              {teacherSubjects.map((assignment, idx) => (
                                <div key={idx} className="text-xs bg-white p-1 rounded">
                                  {assignment.standard}: {assignment.subjects.join(', ')}
                                </div>
                              ))}
                            </div>
                          )}
                          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                            <div 
                              className="bg-green-600 h-2 rounded-full" 
                              style={{width: `${Math.min(totalSubjects * 15, 100)}%`}}
                            ></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Current Subject Assignments</h3>
                  <div className="space-y-3 max-h-80 overflow-y-auto">
                    {Object.keys(subjects).map(standard => (
                      <div key={standard} className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                        <div className="font-medium text-sm mb-2">{standard}</div>
                        {subjects[standard].map(subject => {
                          const assignment = subjectAssignments.find(a => 
                            a.standard === standard && a.subjects.includes(subject)
                          );
                          const teacher = assignment ? teachers.find(t => t.id === assignment.teacherId) : null;
                          
                          return (
                            <div key={subject} className="flex justify-between items-center text-xs bg-white p-2 rounded mb-1">
                              <span>{subject}</span>
                              <span className={teacher ? 'text-green-600' : 'text-red-600'}>
                                {teacher ? teacher.name : 'Not assigned'}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TeacherAssignmentSystem;