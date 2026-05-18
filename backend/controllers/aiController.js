const axios = require('axios');
const Employee = require('../models/Employee');

// @desc    Get AI recommendations for employee
// @route   POST /api/ai/recommend
// @access  Private
const getRecommendation = async (req, res) => {
  try {
    const { employeeId, type } = req.body;

    // Validate input
    if (!employeeId) {
      return res.status(400).json({
        success: false,
        message: 'Employee ID is required'
      });
    }

    // Get employee data
    const employee = await Employee.findById(employeeId);
    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found'
      });
    }

    // Build prompt based on type
    let prompt = '';
    
    if (type === 'promotion') {
      prompt = `Analyze this employee for promotion eligibility:
        Name: ${employee.name}
        Department: ${employee.department}
        Skills: ${employee.skills.join(', ')}
        Performance Score: ${employee.performanceScore}/100
        Experience: ${employee.experience} years
        
        Provide a detailed recommendation about whether this employee should be promoted, 
        including reasoning and any areas for improvement. Format as JSON with fields: 
        recommendation (yes/no), reasoning, suggestedRole, areasForImprovement`;
    } else if (type === 'training') {
      prompt = `Analyze this employee for training needs:
        Name: ${employee.name}
        Department: ${employee.department}
        Skills: ${employee.skills.join(', ')}
        Performance Score: ${employee.performanceScore}/100
        Experience: ${employee.experience} years
        
        Provide training recommendations. Format as JSON with fields: 
        recommendedCourses (array), skillsToDevelop (array), priorityLevel (high/medium/low)`;
    } else if (type === 'feedback') {
      prompt = `Generate performance feedback for this employee:
        Name: ${employee.name}
        Department: ${employee.department}
        Skills: ${employee.skills.join(', ')}
        Performance Score: ${employee.performanceScore}/100
        Experience: ${employee.experience} years
        
        Provide constructive feedback. Format as JSON with fields: 
        strengths (array), areasForImprovement (array), overallFeedback, actionItems (array)`;
    } else {
      // General ranking and analysis
      prompt = `Analyze this employee's performance:
        Name: ${employee.name}
        Department: ${employee.department}
        Skills: ${employee.skills.join(', ')}
        Performance Score: ${employee.performanceScore}/100
        Experience: ${employee.experience} years
        
        Provide comprehensive analysis. Format as JSON with fields: 
        performanceCategory (excellent/good/average/below_average), 
        strengths (array), 
        weaknesses (array), 
        recommendations (array)`;
    }

    // Call AI API
    const aiResponse = await callAIAPI(prompt);

    res.status(200).json({
      success: true,
      employee: {
        id: employee._id,
        name: employee.name,
        department: employee.department,
        skills: employee.skills,
        performanceScore: employee.performanceScore,
        experience: employee.experience
      },
      recommendation: aiResponse
    });
  } catch (error) {
    console.error('AI Recommendation Error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Server error in generating AI recommendation'
    });
  }
};

// @desc    Get ranking for all employees
// @route   POST /api/ai/ranking
// @access  Private
const getEmployeeRanking = async (req, res) => {
  try {
    const employees = await Employee.find().sort({ performanceScore: -1 });

    // Build prompt for ranking analysis
    const employeeData = employees.map((emp, index) => ({
      rank: index + 1,
      name: emp.name,
      department: emp.department,
      skills: emp.skills,
      performanceScore: emp.performanceScore,
      experience: emp.experience
    }));

    const prompt = `Analyze and rank these employees by performance:
      ${JSON.stringify(employeeData, null, 2)}
      
      Provide detailed ranking analysis with insights. Format as JSON with fields:
      rankings (array with rank, name, score, category), 
      topPerformers (array), 
      improvementNeeded (array), 
      insights (array)`;

    // Call AI API
    const aiResponse = await callAIAPI(prompt);

    res.status(200).json({
      success: true,
      employees: employeeData,
      analysis: aiResponse
    });
  } catch (error) {
    console.error('AI Ranking Error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Server error in generating ranking'
    });
  }
};

// Helper function to call AI API
const callAIAPI = async (prompt) => {
  try {
    const apiKey = process.env.AI_API_KEY;
    const apiUrl = process.env.AI_API_URL || 'https://openrouter.ai/api/v1/chat/completions';

    if (!apiKey) {
      // Return mock response if no API key
      return getMockResponse(prompt);
    }

    const response = await axios.post(
      apiUrl,
      {
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are an HR analytics expert. Always respond with valid JSON format.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7
      },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        }
      }
    );

    // Parse the AI response
    const content = response.data.choices[0].message.content;
    try {
      return JSON.parse(content);
    } catch (parseError) {
      // If response is not valid JSON, return as text
      return { rawResponse: content };
    }
  } catch (error) {
    console.error('AI API Error:', error.message);
    // Return mock response on error
    return getMockResponse(prompt);
  }
};

// Mock response for testing without API key
const getMockResponse = (prompt) => {
  if (prompt.includes('promotion')) {
    return {
      recommendation: 'yes',
      reasoning: 'Employee shows strong performance and good skill set',
      suggestedRole: 'Senior Developer',
      areasForImprovement: ['Leadership skills', 'Mentoring experience']
    };
  } else if (prompt.includes('training')) {
    return {
      recommendedCourses: ['Advanced React Patterns', 'System Design'],
      skillsToDevelop: ['Architecture', 'Team Leadership'],
      priorityLevel: 'medium'
    };
  } else if (prompt.includes('feedback')) {
    return {
      strengths: ['Technical skills', 'Problem-solving'],
      areasForImprovement: ['Communication', 'Documentation'],
      overallFeedback: 'Good performance with room for growth',
      actionItems: ['Improve documentation', 'Lead a small project']
    };
  } else {
    return {
      performanceCategory: 'good',
      strengths: ['Strong technical skills', 'Good performance score'],
      weaknesses: ['Limited experience in leadership'],
      recommendations: ['Consider for senior role after training']
    };
  }
};

module.exports = { getRecommendation, getEmployeeRanking };
