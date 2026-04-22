const questions = [
    // SOCIAL (10 questions)
    { id: 1, category: 'social', text: 'How many meaningful conversations per week?', type: 'slider', min: 0, max: 30 },
    { id: 2, category: 'social', text: 'How comfortable in social situations?', type: 'emojiscale', options: ['😔', '😕', '😐', '🙂', '😄'] },
    { id: 3, category: 'social', text: 'Do you prefer group or solo activities?', type: 'mcq', options: ['Solo', 'Balanced', 'Group'] },
    { id: 4, category: 'social', text: 'Hours on social media daily?', type: 'slider', min: 0, max: 12 },
    { id: 5, category: 'social', text: 'How much do you trust new people?', type: 'slider', min: 0, max: 100 },
    { id: 6, category: 'social', text: 'Community involvement level?', type: 'emojiscale', options: ['🌟', '⭐', '✨', '💫', '⚡'] },
    { id: 7, category: 'social', text: 'Resist peer pressure ability?', type: 'slider', min: 0, max: 100 },
    { id: 8, category: 'social', text: 'Do you see yourself as a leader?', type: 'mcq', options: ['No', 'Sometimes', 'Yes'] },
    { id: 9, category: 'social', text: 'Social anxiety level?', type: 'slider', min: 0, max: 10 },
    { id: 10, category: 'social', text: 'Depth of friendships?', type: 'emojiscale', options: ['💔', '💛', '💚', '💙', '💜'] },
    
    // EDUCATIONAL (10 questions)
    { id: 11, category: 'educational', text: 'Study hours per day?', type: 'slider', min: 0, max: 12 },
    { id: 12, category: 'educational', text: 'Preferred learning style?', type: 'imagechoice', options: ['Visual', 'Auditory', 'Reading', 'Kinesthetic'] },
    { id: 13, category: 'educational', text: 'Self-study vs Classroom?', type: 'mcq', options: ['Self-study', 'Both', 'Classroom'] },
    { id: 14, category: 'educational', text: 'Academic stress level?', type: 'slider', min: 0, max: 10 },
    { id: 15, category: 'educational', text: 'Curiosity for new subjects?', type: 'emojiscale', options: ['😴', '🙄', '😐', '🤔', '🤩'] },
    { id: 16, category: 'educational', text: 'Books read per year?', type: 'slider', min: 0, max: 50 },
    { id: 17, category: 'educational', text: 'Career path clarity?', type: 'slider', min: 0, max: 100 },
    { id: 18, category: 'educational', text: 'Online courses engagement?', type: 'emojiscale', options: ['📱', '💻', '🖥️', '📚', '🎓'] },
    { id: 19, category: 'educational', text: 'Mentor accessibility?', type: 'mcq', options: ['No', 'Limited', 'Good'] },
    { id: 20, category: 'educational', text: 'Academic satisfaction?', type: 'slider', min: 0, max: 100 },
    
    // EMOTIONAL (10 questions)
    { id: 21, category: 'emotional', text: 'Emotional wellbeing?', type: 'emojiscale', options: ['😔', '😕', '😐', '🙂', '😄'] },
    { id: 22, category: 'emotional', text: 'Main stress trigger?', type: 'mcq', options: ['Work', 'Relationships', 'Health', 'Finances'] },
    { id: 23, category: 'emotional', text: 'Emotion regulation ability?', type: 'slider', min: 0, max: 100 },
    { id: 24, category: 'emotional', text: 'Sleep quality?', type: 'slider', min: 0, max: 10 },
    { id: 25, category: 'emotional', text: 'Journaling frequency?', type: 'slider', min: 0, max: 7 },
    { id: 26, category: 'emotional', text: 'Openness to therapy?', type: 'emojiscale', options: ['🚫', '🤔', '👍', '💪', '🌟'] },
    { id: 27, category: 'emotional', text: 'Loneliness frequency?', type: 'slider', min: 0, max: 10 },
    { id: 28, category: 'emotional', text: 'Optimism about future?', type: 'slider', min: 0, max: 100 },
    { id: 29, category: 'emotional', text: 'Emotional expression comfort?', type: 'emojiscale', options: ['😶', '😐', '🙂', '😊', '🥰'] },
    { id: 30, category: 'emotional', text: 'Emotional baseline?', type: 'imagechoice', options: ['Calm', 'Energetic', 'Balanced', 'Sensitive'] },
    
    // CULTURAL (10 questions)
    { id: 31, category: 'cultural', text: 'Most peaceful environment?', type: 'imagechoice', options: ['City', 'Nature', 'Ocean', 'Mountains'] },
    { id: 32, category: 'cultural', text: 'Cultural identity pride?', type: 'slider', min: 0, max: 100 },
    { id: 33, category: 'cultural', text: 'Traditional vs Modern values?', type: 'mcq', options: ['Traditional', 'Balanced', 'Modern'] },
    { id: 34, category: 'cultural', text: 'Language diversity comfort?', type: 'slider', min: 0, max: 10 },
    { id: 35, category: 'cultural', text: 'Media consumption type?', type: 'mcq', options: ['Local', 'National', 'International'] },
    { id: 36, category: 'cultural', text: 'Cultural celebrations importance?', type: 'emojiscale', options: ['🎉', '🎊', '🎈', '✨', '🌟'] },
    { id: 37, category: 'cultural', text: 'Food habit diversity?', type: 'slider', min: 0, max: 10 },
    { id: 38, category: 'cultural', text: 'Travel openness?', type: 'slider', min: 0, max: 100 },
    { id: 39, category: 'cultural', text: 'Religion/Spirituality importance?', type: 'emojiscale', options: ['🙏', '🕉️', '☮️', '💫', '✨'] },
    { id: 40, category: 'cultural', text: 'Cross-cultural engagement?', type: 'slider', min: 0, max: 10 },
    
    // DIGITAL (10 questions)
    { id: 41, category: 'digital', text: 'Daily screen time (hours)?', type: 'slider', min: 0, max: 16 },
    { id: 42, category: 'digital', text: 'Social media mood impact?', type: 'emojiscale', options: ['😢', '😕', '😐', '🙂', '😊'] },
    { id: 43, category: 'digital', text: 'Tech dependency level?', type: 'slider', min: 0, max: 10 },
    { id: 44, category: 'digital', text: 'Digital detox frequency?', type: 'slider', min: 0, max: 30 },
    { id: 45, category: 'digital', text: 'AI awareness level?', type: 'mcq', options: ['Low', 'Medium', 'High'] },
    { id: 46, category: 'digital', text: 'Online privacy concern?', type: 'emojiscale', options: ['😰', '😟', '😐', '😌', '😎'] },
    { id: 47, category: 'digital', text: 'Gaming hours per week?', type: 'slider', min: 0, max: 40 },
    { id: 48, category: 'digital', text: 'Remote work comfort?', type: 'slider', min: 0, max: 100 },
    { id: 49, category: 'digital', text: 'Content creation interest?', type: 'emojiscale', options: ['🎬', '📷', '🎙️', '✍️', '🎨'] },
    { id: 50, category: 'digital', text: 'Primary device?', type: 'imagechoice', options: ['Phone', 'Laptop', 'Tablet', 'Desktop'] },
    
    // ENVIRONMENTAL (10 questions)
    { id: 51, category: 'environmental', text: 'Eco-conscious habits?', type: 'slider', min: 0, max: 100 },
    { id: 52, category: 'environmental', text: 'Recycling frequency?', type: 'slider', min: 0, max: 10 },
    { id: 53, category: 'environmental', text: 'Climate change concern?', type: 'emojiscale', options: ['🌍', '🌎', '🌏', '🌱', '💚'] },
    { id: 54, category: 'environmental', text: 'Nature time per week (hours)?', type: 'slider', min: 0, max: 40 },
    { id: 55, category: 'environmental', text: 'Sustainable buying?', type: 'mcq', options: ['Never', 'Sometimes', 'Often', 'Always'] },
    { id: 56, category: 'environmental', text: 'Energy use awareness?', type: 'slider', min: 0, max: 100 },
    { id: 57, category: 'environmental', text: 'Public transport use?', type: 'slider', min: 0, max: 30 },
    { id: 58, category: 'environmental', text: 'Plant-based diet openness?', type: 'emojiscale', options: ['🥩', '🍗', '🥚', '🥗', '🌿'] },
    { id: 59, category: 'environmental', text: 'Lifestyle footprint?', type: 'slider', min: 0, max: 10 },
    { id: 60, category: 'environmental', text: 'Top environmental action?', type: 'imagechoice', options: ['Reduce Waste', 'Save Water', 'Plant Trees', 'Less Plastic', 'Save Energy'] }
];

const categories = {
    social: { name: 'Social', questions: questions.filter(q => q.category === 'social') },
    educational: { name: 'Educational', questions: questions.filter(q => q.category === 'educational') },
    emotional: { name: 'Emotional', questions: questions.filter(q => q.category === 'emotional') },
    cultural: { name: 'Cultural', questions: questions.filter(q => q.category === 'cultural') },
    digital: { name: 'Digital & Tech', questions: questions.filter(q => q.category === 'digital') },
    environmental: { name: 'Environmental', questions: questions.filter(q => q.category === 'environmental') }
};

export { questions, categories };
