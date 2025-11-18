const { useState, useEffect, useRef } = React;

const TallyMarkApp = () => {
  const [gameState, setGameState] = useState('playing');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [allProblems, setAllProblems] = useState([]);
  const [userAnswers, setUserAnswers] = useState([]);
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);

  const animalEmojis = {
    'Dogs': '🐕',
    'Cats': '🐈',
    'Birds': '🐦',
    'Fish': '🐠',
    'Rabbits': '🐰',
    'Butterflies': '🦋'
  };

  const RefreshCw = ({ size = 24, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <polyline points="23 4 23 10 17 10"></polyline>
      <polyline points="1 20 1 14 7 14"></polyline>
      <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>
    </svg>
  );

  const Check = ({ size = 24, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
  );

  const X = ({ size = 24, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
  );

  const Trophy = ({ size = 24, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path>
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path>
      <path d="M4 22h16"></path>
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path>
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path>
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path>
    </svg>
  );

  const Home = ({ size = 24, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
      <polyline points="9 22 9 12 15 12 15 22"></polyline>
    </svg>
  );

  const ChevronLeft = ({ size = 24, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <polyline points="15 18 9 12 15 6"></polyline>
    </svg>
  );

  const ChevronRight = ({ size = 24, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <polyline points="9 18 15 12 9 6"></polyline>
    </svg>
  );

  const Eraser = ({ size = 24, className = "" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21"></path>
      <path d="M22 21H7"></path>
      <path d="m5 11 9 9"></path>
    </svg>
  );

  const generateTallyMarks = (count) => {
    const fullGroups = Math.floor(count / 5);
    const remainder = count % 5;
    
    return (
      React.createElement('div', { className: "flex flex-wrap justify-center items-center gap-3" },
        [...Array(fullGroups)].map((_, i) => (
          React.createElement('svg', { key: `group-${i}`, width: "50", height: "60", viewBox: "0 0 50 60", className: "inline-block" },
            React.createElement('line', { x1: "10", y1: "10", x2: "10", y2: "50", stroke: "#1e40af", strokeWidth: "3", strokeLinecap: "round" }),
            React.createElement('line', { x1: "20", y1: "10", x2: "20", y2: "50", stroke: "#1e40af", strokeWidth: "3", strokeLinecap: "round" }),
            React.createElement('line', { x1: "30", y1: "10", x2: "30", y2: "50", stroke: "#1e40af", strokeWidth: "3", strokeLinecap: "round" }),
            React.createElement('line', { x1: "40", y1: "10", x2: "40", y2: "50", stroke: "#1e40af", strokeWidth: "3", strokeLinecap: "round" }),
            React.createElement('line', { x1: "5", y1: "15", x2: "45", y2: "45", stroke: "#dc2626", strokeWidth: "4", strokeLinecap: "round" })
          )
        )),
        remainder > 0 && (
          React.createElement('svg', { key: "remainder", width: "50", height: "60", viewBox: "0 0 50 60", className: "inline-block" },
            [...Array(remainder)].map((_, i) => (
              React.createElement('line', { 
                key: `rem-${i}`,
                x1: 10 + i * 10, 
                y1: "10", 
                x2: 10 + i * 10, 
                y2: "50", 
                stroke: "#1e40af", 
                strokeWidth: "3", 
                strokeLinecap: "round"
              })
            ))
          )
        )
      )
    );
  };

  const generateProblem = () => {
    const col1 = Math.floor(Math.random() * 10) + 1;
    const col2 = Math.floor(Math.random() * 10) + 1;
    const col3 = Math.floor(Math.random() * 10) + 1;
    
    const animalTypes = Object.keys(animalEmojis);
    const shuffled = [...animalTypes].sort(() => Math.random() - 0.5);
    
    const columns = [
      { count: col1, label: shuffled[0], emoji: animalEmojis[shuffled[0]], letter: 'A' },
      { count: col2, label: shuffled[1], emoji: animalEmojis[shuffled[1]], letter: 'B' },
      { count: col3, label: shuffled[2], emoji: animalEmojis[shuffled[2]], letter: 'C' }
    ];

    const problemTypes = [
      {
        type: 'count',
        weight: 2,
        generate: (cols) => {
          const targetIdx = Math.floor(Math.random() * 3);
          return {
            question: `How many tally marks are in the ${cols[targetIdx].label} column?`,
            correctAnswer: String(cols[targetIdx].count),
            acceptMultiple: false
          };
        }
      },
      {
        type: 'total',
        weight: 2,
        generate: (cols) => ({
          question: 'What is the TOTAL of all three columns added together?',
          correctAnswer: String(cols.reduce((sum, col) => sum + col.count, 0)),
          acceptMultiple: false
        })
      },
      {
        type: 'most',
        weight: 1,
        generate: (cols) => {
          const maxCount = Math.max(...cols.map(c => c.count));
          const validAnswers = cols
            .filter(c => c.count === maxCount)
            .map(c => c.label);
          
          if (validAnswers.length > 1) {
            return problemTypes[0].generate(cols);
          }
          
          return {
            question: 'Which animal has the MOST tally marks? (Type the animal name)',
            correctAnswer: validAnswers[0],
            validAnswers: validAnswers,
            acceptMultiple: true
          };
        }
      },
      {
        type: 'least',
        weight: 1,
        generate: (cols) => {
          const minCount = Math.min(...cols.map(c => c.count));
          const validAnswers = cols
            .filter(c => c.count === minCount)
            .map(c => c.label);
          
          if (validAnswers.length > 1) {
            return problemTypes[0].generate(cols);
          }
          
          return {
            question: 'Which animal has the LEAST tally marks? (Type the animal name)',
            correctAnswer: validAnswers[0],
            validAnswers: validAnswers,
            acceptMultiple: true
          };
        }
      },
      {
        type: 'subtract',
        weight: 2,
        generate: (cols) => {
          const idx1 = Math.floor(Math.random() * 3);
          let idx2 = Math.floor(Math.random() * 3);
          while (idx2 === idx1) {
            idx2 = Math.floor(Math.random() * 3);
          }
          const larger = cols[idx1].count > cols[idx2].count ? idx1 : idx2;
          const smaller = larger === idx1 ? idx2 : idx1;
          const difference = cols[larger].count - cols[smaller].count;
          
          return {
            question: `How many MORE tally marks does ${cols[larger].label} have than ${cols[smaller].label}?`,
            correctAnswer: String(difference),
            acceptMultiple: false
          };
        }
      },
      {
        type: 'word-problem-equal',
        weight: 2,
        generate: (cols) => {
          const total = cols.reduce((sum, col) => sum + col.count, 0);
          const knownIdx = Math.floor(Math.random() * 3);
          const known = cols[knownIdx].count;
          const knownAnimal = cols[knownIdx].label;
          const remaining = total - known;
          
          if (remaining % 2 !== 0 || remaining <= 0) {
            return problemTypes[0].generate(cols);
          }
          
          const eachGets = remaining / 2;
          const otherAnimals = cols.filter((_, i) => i !== knownIdx);
          const answerAnimal = otherAnimals[Math.floor(Math.random() * 2)];
          
          const modifiedColumns = cols.map((col, idx) => {
            if (idx === knownIdx) {
              return col;
            } else {
              return { ...col, count: 0, hidden: true };
            }
          });
          
          const contexts = [
            {
              question: `Look at the chart! There are ${total} animals total. ${known} are ${knownAnimal}. The rest are split EQUALLY between ${otherAnimals[0].label} and ${otherAnimals[1].label}. How many ${answerAnimal.label} are there?`,
              modifiedColumns
            },
            {
              question: `Count all the animals: there are ${total} total. You can see ${known} ${knownAnimal} in the chart. The remaining animals are divided EQUALLY into ${otherAnimals[0].label} and ${otherAnimals[1].label}. How many ${answerAnimal.label} are there?`,
              modifiedColumns
            }
          ];
          
          const selected = contexts[Math.floor(Math.random() * contexts.length)];
          
          return {
            question: selected.question,
            correctAnswer: String(eachGets),
            acceptMultiple: false,
            modifiedColumns: selected.modifiedColumns
          };
        }
      },
      {
        type: 'word-problem-combine',
        weight: 2,
        generate: (cols) => {
          const idx1 = Math.floor(Math.random() * 3);
          let idx2 = Math.floor(Math.random() * 3);
          while (idx2 === idx1) {
            idx2 = Math.floor(Math.random() * 3);
          }
          
          const combined = cols[idx1].count + cols[idx2].count;
          
          const contexts = [
            {
              question: `Look at the chart! If we put the ${cols[idx1].label} and the ${cols[idx2].label} together in one pen, how many animals will be in that pen?`
            },
            {
              question: `Using the tally marks above, add the ${cols[idx1].label} and the ${cols[idx2].label}. What is the total?`
            },
            {
              question: `The zookeeper wants to count the ${cols[idx1].label} and ${cols[idx2].label} together. How many animals is that altogether?`
            }
          ];
          
          const selected = contexts[Math.floor(Math.random() * contexts.length)];
          
          return {
            question: selected.question,
            correctAnswer: String(combined),
            acceptMultiple: false
          };
        }
      },
      {
        type: 'word-problem-missing',
        weight: 2,
        generate: (cols) => {
          const total = cols.reduce((sum, col) => sum + col.count, 0);
          const targetIdx = Math.floor(Math.random() * 3);
          const otherTwo = cols.filter((_, i) => i !== targetIdx);
          const missing = cols[targetIdx].count;
          
          const modifiedColumns = cols.map((col, idx) => {
            if (idx === targetIdx) {
              return { ...col, count: 0, hidden: true };
            } else {
              return col;
            }
          });
          
          const contexts = [
            {
              question: `Look at the tally marks! If there are ${total} animals altogether, and we already see ${otherTwo[0].count} ${otherTwo[0].label} and ${otherTwo[1].count} ${otherTwo[1].label}, how many ${cols[targetIdx].label} are there?`,
              modifiedColumns
            },
            {
              question: `The chart shows ${total} animals in total. You can count ${otherTwo[0].count} ${otherTwo[0].label} and ${otherTwo[1].count} ${otherTwo[1].label} in the tally marks. How many ${cols[targetIdx].label} must there be?`,
              modifiedColumns
            }
          ];
          
          const selected = contexts[Math.floor(Math.random() * contexts.length)];
          
          return {
            question: selected.question,
            correctAnswer: String(missing),
            acceptMultiple: false,
            modifiedColumns: selected.modifiedColumns
          };
        }
      },
      {
        type: 'word-problem-difference',
        weight: 2,
        generate: (cols) => {
          const idx1 = Math.floor(Math.random() * 3);
          let idx2 = Math.floor(Math.random() * 3);
          while (idx2 === idx1) {
            idx2 = Math.floor(Math.random() * 3);
          }
          
          const larger = cols[idx1].count > cols[idx2].count ? idx1 : idx2;
          const smaller = larger === idx1 ? idx2 : idx1;
          const difference = cols[larger].count - cols[smaller].count;
          
          const contexts = [
            {
              question: `Look at the chart! The farmer needs to bring ${cols[larger].label} and ${cols[smaller].label} to town. If each ${cols[larger].label} needs a buddy ${cols[smaller].label}, how many ${cols[larger].label} will NOT have a buddy?`
            },
            {
              question: `Using the tally marks, compare ${cols[larger].label} and ${cols[smaller].label}. If we pair them up one-to-one, how many ${cols[larger].label} will be left over?`
            }
          ];
          
          const selected = contexts[Math.floor(Math.random() * contexts.length)];
          
          return {
            question: selected.question,
            correctAnswer: String(difference),
            acceptMultiple: false
          };
        }
      },
      {
        type: 'word-problem-multi-part',
        weight: 2,
        generate: (cols) => {
          const total = cols.reduce((sum, col) => sum + col.count, 0);
          
          let attempts = 0;
          while ((cols[0].count === cols[1].count || cols[0].count === cols[2].count || cols[1].count === cols[2].count) && attempts < 10) {
            cols[0].count = Math.floor(Math.random() * 10) + 1;
            cols[1].count = Math.floor(Math.random() * 10) + 1;
            cols[2].count = Math.floor(Math.random() * 10) + 1;
            attempts++;
          }
          
          const sortedCols = [...cols].sort((a, b) => b.count - a.count);
          const mostAnimal = sortedCols[0].label;
          const secondMost = sortedCols[1];
          const thirdPlace = sortedCols[2];
          
          const numToChange = sortedCols[0].count - secondMost.count + 1;
          
          if (numToChange > thirdPlace.count) {
            cols.find(c => c.label === thirdPlace.label).count = numToChange + 1;
          }
          
          const newFavorite = secondMost.label;
          const newTotal = cols.reduce((sum, col) => sum + col.count, 0);
          
          const contexts = [
            {
              question1: `Which animal has the MOST votes right now?`,
              question2: `If ${numToChange} students switch from ${thirdPlace.label} to ${secondMost.label}, which animal will have the MOST votes?`,
              intro: `The chart shows ${newTotal} votes for favorite animals.`
            },
            {
              question1: `What is the MOST popular pet right now?`,
              question2: `If ${numToChange} students change from ${thirdPlace.label} to ${secondMost.label}, what is the MOST popular pet now?`,
              intro: `Look at the tally marks! ${newTotal} students chose their favorite pet.`
            }
          ];
          
          const selected = contexts[Math.floor(Math.random() * contexts.length)];
          
          return {
            type: 'word-problem-multi-part',
            question: selected.intro,
            question1: selected.question1,
            question2: selected.question2,
            correctAnswer: mostAnimal,
            correctAnswer2: newFavorite,
            acceptMultiple: false,
            isMultiPart: true
          };
        }
      }
    ];

    const weightedTypes = [];
    problemTypes.forEach(type => {
      for (let i = 0; i < type.weight; i++) {
        weightedTypes.push(type);
      }
    });
    
    const selectedType = weightedTypes[Math.floor(Math.random() * weightedTypes.length)];
    const problemData = selectedType.generate(columns);

    return {
      columns,
      question: problemData.question,
      correctAnswer: problemData.correctAnswer,
      validAnswers: problemData.validAnswers || [problemData.correctAnswer],
      type: selectedType.type,
      acceptMultiple: problemData.acceptMultiple,
      modifiedColumns: problemData.modifiedColumns || null,
      isMultiPart: problemData.isMultiPart || false,
      question1: problemData.question1 || null,
      question2: problemData.question2 || null,
      correctAnswer2: problemData.correctAnswer2 || null
    };
  };

  const initializeTest = () => {
    const problems = [];
    
    let equalCount = 0;
    let missingCount = 0;
    let multiPartCount = 0;
    let attempts = 0;
    const maxAttempts = 200;
    
    console.log('Starting test generation...');
    
    while (equalCount < 2 && attempts < maxAttempts) {
      const problem = generateProblem();
      if (problem.type === 'word-problem-equal') {
        problems.push(problem);
        equalCount++;
        console.log('Added equal division problem', equalCount);
      }
      attempts++;
    }
    
    attempts = 0;
    while (missingCount < 2 && attempts < maxAttempts) {
      const problem = generateProblem();
      if (problem.type === 'word-problem-missing') {
        problems.push(problem);
        missingCount++;
        console.log('Added missing number problem', missingCount);
      }
      attempts++;
    }
    
    attempts = 0;
    while (multiPartCount < 2 && attempts < maxAttempts) {
      const problem = generateProblem();
      console.log('Generated problem type:', problem.type, 'isMultiPart:', problem.isMultiPart);
      if (problem.type === 'word-problem-multi-part' && problem.isMultiPart === true) {
        problems.push(problem);
        multiPartCount++;
        console.log('Added multi-part problem', multiPartCount);
      }
      attempts++;
    }
    
    console.log('Final counts - Equal:', equalCount, 'Missing:', missingCount, 'MultiPart:', multiPartCount);
    
    while (problems.length < 10) {
      problems.push(generateProblem());
    }
    
    for (let i = problems.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [problems[i], problems[j]] = [problems[j], problems[i]];
    }
    
    console.log('Final problem types:', problems.map(p => ({ type: p.type, isMultiPart: p.isMultiPart })));
    
    setAllProblems(problems);
    setCurrentQuestionIndex(0);
    setUserAnswers(Array(10).fill({ userAnswer: '', isCorrect: false, correctAnswer: '' }));
    setGameState('playing');
  };

  useEffect(() => {
    initializeTest();
  }, []);

  const startDrawing = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    
    let x, y;
    if (e.type === 'mousedown') {
      x = (e.clientX - rect.left) * scaleX;
      y = (e.clientY - rect.top) * scaleY;
    } else {
      x = (e.touches[0].clientX - rect.left) * scaleX;
      y = (e.touches[0].clientY - rect.top) * scaleY;
    }
    
    setIsDrawing(true);
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    e.preventDefault();
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    
    let x, y;
    if (e.type === 'mousemove') {
      x = (e.clientX - rect.left) * scaleX;
      y = (e.clientY - rect.top) * scaleY;
    } else {
      x = (e.touches[0].clientX - rect.left) * scaleX;
      y = (e.touches[0].clientY - rect.top) * scaleY;
    }
    
    ctx.lineTo(x, y);
    ctx.strokeStyle = '#1e40af';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const saveCurrentAnswer = () => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = {
      ...newAnswers[currentQuestionIndex],
      userAnswer: newAnswers[currentQuestionIndex].userAnswer || ''
    };
    setUserAnswers(newAnswers);
  };

  const handleAnswerChange = (value) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = {
      ...newAnswers[currentQuestionIndex],
      userAnswer: value
    };
    setUserAnswers(newAnswers);
  };

  const handleAnswer2Change = (value) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = {
      ...newAnswers[currentQuestionIndex],
      userAnswer2: value
    };
    setUserAnswers(newAnswers);
  };

  const goToPrevious = () => {
    if (currentQuestionIndex > 0) {
      saveCurrentAnswer();
      clearCanvas();
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const goToNext = () => {
    if (currentQuestionIndex < 9) {
      saveCurrentAnswer();
      clearCanvas();
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const submitTest = () => {
    const gradedAnswers = allProblems.map((problem, idx) => {
      const userAns = userAnswers[idx].userAnswer.trim().toLowerCase();
      let isCorrect = false;
      
      if (problem.isMultiPart) {
        const userAns2 = (userAnswers[idx].userAnswer2 || '').trim().toLowerCase();
        const correct1 = userAns === problem.correctAnswer.toLowerCase();
        const correct2 = userAns2 === problem.correctAnswer2.toLowerCase();
        isCorrect = correct1 && correct2;
        
        return {
          userAnswer: userAnswers[idx].userAnswer,
          userAnswer2: userAnswers[idx].userAnswer2,
          isCorrect,
          correctAnswer: problem.correctAnswer,
          correctAnswer2: problem.correctAnswer2,
          isMultiPart: true
        };
      } else {
        if (problem.acceptMultiple) {
          const validAnswersLower = problem.validAnswers.map(a => a.toLowerCase());
          isCorrect = validAnswersLower.includes(userAns);
        } else {
          isCorrect = userAns === problem.correctAnswer.toLowerCase();
        }
        
        return {
          userAnswer: userAnswers[idx].userAnswer,
          isCorrect,
          correctAnswer: problem.correctAnswer
        };
      }
    });
    
    setUserAnswers(gradedAnswers);
    setGameState('results');
  };

  const restartTest = () => {
    initializeTest();
  };

  if (allProblems.length === 0) return React.createElement('div', { className: "p-8" }, 'Loading...');

  if (gameState === 'results') {
    const correctCount = userAnswers.filter(a => a.isCorrect).length;
    const percentage = Math.round((correctCount / 10) * 100);
    
    let grade, gradeColor, message;
    if (percentage >= 90) {
      grade = 'A';
      gradeColor = 'text-green-600';
      message = 'Outstanding! You\'re a math star! ⭐';
    } else if (percentage >= 80) {
      grade = 'B';
      gradeColor = 'text-blue-600';
      message = 'Great job! Keep up the good work! 🎉';
    } else if (percentage >= 70) {
      grade = 'C';
      gradeColor = 'text-yellow-600';
      message = 'Good effort! Practice makes perfect! 💪';
    } else if (percentage >= 60) {
      grade = 'D';
      gradeColor = 'text-orange-600';
      message = 'Keep trying! You can do it! 🌟';
    } else {
      grade = 'F';
      gradeColor = 'text-red-600';
      message = 'Don\'t give up! Let\'s practice more! 📚';
    }

    return (
      React.createElement('div', { className: "min-h-screen bg-gradient-to-b from-blue-100 to-purple-100 p-4" },
        React.createElement('div', { className: "max-w-4xl mx-auto" },
          React.createElement('div', { className: "bg-white rounded-3xl shadow-2xl p-8" },
            React.createElement('div', { className: "text-center mb-8" },
              React.createElement(Trophy, { size: 80, className: "mx-auto text-yellow-500 mb-4" }),
              React.createElement('h1', { className: "text-5xl font-bold text-purple-600 mb-4" }, 'Test Complete!'),
              React.createElement('div', { className: `text-8xl font-bold ${gradeColor} mb-4` }, grade),
              React.createElement('div', { className: "text-3xl font-bold text-gray-700 mb-2" }, `${correctCount} out of 10 Correct`),
              React.createElement('div', { className: "text-2xl text-gray-600 mb-4" }, `${percentage}%`),
              React.createElement('div', { className: "text-2xl font-semibold text-purple-600" }, message)
            ),

            React.createElement('div', { className: "bg-gray-50 rounded-2xl p-6 mb-6" },
              React.createElement('h2', { className: "text-2xl font-bold text-gray-800 mb-4" }, '📊 Your Results:'),
              React.createElement('div', { className: "space-y-3" },
                allProblems.map((problem, idx) => (
                  React.createElement('div', { 
                    key: idx, 
                    className: `p-4 rounded-xl border-2 ${
                      userAnswers[idx]?.isCorrect 
                        ? 'bg-green-50 border-green-300' 
                        : 'bg-red-50 border-red-300'
                    }`
                  },
                    React.createElement('div', { className: "flex items-start gap-3" },
                      React.createElement('div', { className: "flex-shrink-0 mt-1" },
                        userAnswers[idx]?.isCorrect ? 
                          React.createElement(Check, { size: 24, className: "text-green-600" }) :
                          React.createElement(X, { size: 24, className: "text-red-600" })
                      ),
                      React.createElement('div', { className: "flex-1" },
                        React.createElement('div', { className: "font-bold text-gray-800 mb-1" },
                          `Question ${idx + 1}: ${problem.question}`
                        ),
                        problem.isMultiPart ? (
                          React.createElement(React.Fragment, null,
                            React.createElement('div', { className: "text-sm mb-1" },
                              React.createElement('span', { className: "font-semibold" }, 'Part 1:'),
                              ` ${problem.question1}`
                            ),
                            React.createElement('div', { className: "text-sm mb-1" },
                              React.createElement('span', { className: "font-semibold" }, 'Your answer:'),
                              ` ${userAnswers[idx]?.userAnswer || '(No answer)'}`
                            ),
                            !userAnswers[idx]?.isCorrect && (
                              React.createElement('div', { className: "text-sm text-red-700 mb-2" },
                                React.createElement('span', { className: "font-semibold" }, 'Correct answer:'),
                                ` ${userAnswers[idx]?.correctAnswer}`
                              )
                            ),
                            
                            React.createElement('div', { className: "text-sm mb-1 mt-2" },
                              React.createElement('span', { className: "font-semibold" }, 'Part 2:'),
                              ` ${problem.question2}`
                            ),
                            React.createElement('div', { className: "text-sm mb-1" },
                              React.createElement('span', { className: "font-semibold" }, 'Your answer:'),
                              ` ${userAnswers[idx]?.userAnswer2 || '(No answer)'}`
                            ),
                            !userAnswers[idx]?.isCorrect && (
                              React.createElement('div', { className: "text-sm text-red-700" },
                                React.createElement('span', { className: "font-semibold" }, 'Correct answer:'),
                                ` ${userAnswers[idx]?.correctAnswer2}`
                              )
                            )
                          )
                        ) : (
                          React.createElement(React.Fragment, null,
                            React.createElement('div', { className: "text-sm" },
                              React.createElement('span', { className: "font-semibold" }, 'Your answer:'),
                              ` ${userAnswers[idx]?.userAnswer || '(No answer)'}`
                            ),
                            !userAnswers[idx]?.isCorrect && (
                              React.createElement('div', { className: "text-sm text-red-700 mt-1" },
                                React.createElement('span', { className: "font-semibold" }, 'Correct answer:'),
                                ` ${userAnswers[idx]?.correctAnswer}`
                              )
                            )
                          )
                        )
                      )
                    )
                  )
                ))
              )
            ),

            React.createElement('button', {
              onClick: restartTest,
              className: "w-full bg-purple-500 hover:bg-purple-600 text-white font-bold py-4 px-8 rounded-xl text-2xl transition-colors flex items-center justify-center gap-3"
            },
              React.createElement(Home, { size: 32 }),
              'Take Another Test'
            )
          )
        )
      )
    );
  }

  const currentProblem = allProblems[currentQuestionIndex];
  const displayColumns = currentProblem.modifiedColumns || currentProblem.columns;
  const currentAnswer = userAnswers[currentQuestionIndex]?.userAnswer || '';
  const currentAnswer2 = userAnswers[currentQuestionIndex]?.userAnswer2 || '';

  return (
    React.createElement('div', { className: "min-h-screen bg-gradient-to-b from-blue-100 to-purple-100 p-4" },
      React.createElement('div', { className: "max-w-4xl mx-auto" },
        React.createElement('div', { className: "bg-white rounded-3xl shadow-2xl p-8 mb-6" },
          React.createElement('div', { className: "flex justify-between items-center mb-6" },
            React.createElement('h1', { className: "text-4xl font-bold text-purple-600" }, '🎓 Tally Marks Test'),
            React.createElement('div', { className: "text-right" },
              React.createElement('div', { className: "text-2xl font-bold text-blue-600" },
                `Question ${currentQuestionIndex + 1} of 10`
              ),
              React.createElement('div', { className: "text-sm text-gray-600" },
                `${userAnswers.filter(a => a?.userAnswer?.trim()).length} answered`
              )
            )
          ),

          React.createElement('div', { className: "bg-yellow-50 border-4 border-yellow-300 rounded-2xl p-6 mb-8" },
            React.createElement('div', { className: "grid grid-cols-3 gap-4 mb-6" },
              displayColumns.map((col, idx) => (
                React.createElement('div', { key: idx, className: "bg-white rounded-xl p-4 border-2 border-gray-300" },
                  React.createElement('div', { className: "text-center mb-3" },
                    React.createElement('div', { className: "text-5xl mb-2" }, col.emoji),
                    React.createElement('div', { className: "text-xl font-bold text-purple-600" }, col.label)
                  ),
                  React.createElement('div', { className: "text-center min-h-[120px] flex items-center justify-center py-4" },
                    col.hidden ? 
                      React.createElement('div', { className: "text-6xl text-gray-400" }, '?') :
                      generateTallyMarks(col.count)
                  )
                )
              ))
            )
          ),

          React.createElement('div', { className: "bg-blue-50 rounded-2xl p-6 mb-6" },
            React.createElement('h2', { className: "text-2xl font-bold text-blue-800 mb-4" },
              `❓ ${currentProblem.question}`
            ),
            
            React.createElement('div', { className: "mb-6" },
              React.createElement('div', { className: "flex justify-between items-center mb-2" },
                React.createElement('label', { className: "text-lg font-semibold text-gray-700" }, '📝 Show Your Work:'),
                React.createElement('button', {
                  onClick: clearCanvas,
                  className: "bg-gray-400 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded-lg text-sm transition-colors flex items-center gap-2"
                },
                  React.createElement(Eraser, { size: 16 }),
                  ' Clear'
                )
              ),
              React.createElement('canvas', {
                ref: canvasRef,
                width: 800,
                height: 300,
                className: "border-4 border-blue-300 rounded-xl bg-white cursor-crosshair w-full touch-none",
                style: { maxWidth: '100%', height: 'auto' },
                onMouseDown: startDrawing,
                onMouseMove: draw,
                onMouseUp: stopDrawing,
                onMouseLeave: stopDrawing,
                onTouchStart: startDrawing,
                onTouchMove: draw,
                onTouchEnd: stopDrawing
              })
            ),
            
            currentProblem.isMultiPart ? (
              React.createElement('div', { className: "space-y-4 mb-4" },
                React.createElement('div', { className: "bg-white rounded-xl p-4 border-2 border-blue-300" },
                  React.createElement('label', { className: "text-lg font-semibold text-blue-700 mb-2 block" },
                    `Part 1: ${currentProblem.question1}`
                  ),
                  React.createElement('input', {
                    type: "text",
                    value: currentAnswer,
                    onChange: (e) => handleAnswerChange(e.target.value),
                    className: "w-full text-xl p-3 border-2 border-blue-200 rounded-lg focus:outline-none focus:border-blue-500",
                    placeholder: "Answer to Part 1..."
                  })
                ),
                
                React.createElement('div', { className: "bg-white rounded-xl p-4 border-2 border-blue-300" },
                  React.createElement('label', { className: "text-lg font-semibold text-blue-700 mb-2 block" },
                    `Part 2: ${currentProblem.question2}`
                  ),
                  React.createElement('input', {
                    type: "text",
                    value: currentAnswer2,
                    onChange: (e) => handleAnswer2Change(e.target.value),
                    className: "w-full text-xl p-3 border-2 border-blue-200 rounded-lg focus:outline-none focus:border-blue-500",
                    placeholder: "Answer to Part 2..."
                  })
                )
              )
            ) : (
              React.createElement('div', { className: "flex gap-4 items-center mb-4" },
                React.createElement('input', {
                  type: "text",
                  value: currentAnswer,
                  onChange: (e) => handleAnswerChange(e.target.value),
                  className: "flex-1 text-2xl p-4 border-4 border-blue-300 rounded-xl focus:outline-none focus:border-blue-500",
                  placeholder: "Type your answer here..."
                })
              )
            ),

            React.createElement('div', { className: "flex gap-4" },
              React.createElement('button', {
                onClick: goToPrevious,
                disabled: currentQuestionIndex === 0,
                className: "flex-1 bg-gray-500 hover:bg-gray-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-xl text-lg transition-colors flex items-center justify-center gap-2"
              },
                React.createElement(ChevronLeft, { size: 24 }),
                ' Previous'
              ),
              
              currentQuestionIndex < 9 ? (
                React.createElement('button', {
                  onClick: goToNext,
                  className: "flex-1 bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-xl text-lg transition-colors flex items-center justify-center gap-2"
                },
                  'Next ',
                  React.createElement(ChevronRight, { size: 24 })
                )
              ) : (
                React.createElement('button', {
                  onClick: submitTest,
                  className: "flex-1 bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-xl text-lg transition-colors flex items-center justify-center gap-2"
                },
                  'Submit Test ',
                  React.createElement(Check, { size: 24 })
                )
              )
            )
          )
        ),

        React.createElement('div', { className: "bg-white rounded-2xl shadow-lg p-4" },
          React.createElement('div', { className: "flex gap-2" },
            [...Array(10)].map((_, idx) => (
              React.createElement('div', {
                key: idx,
                className: `flex-1 h-3 rounded-full ${
                  userAnswers[idx]?.userAnswer?.trim()
                    ? 'bg-blue-500'
                    : idx === currentQuestionIndex
                    ? 'bg-blue-300'
                    : 'bg-gray-300'
                }`
              })
            ))
          ),
          React.createElement('div', { className: "text-center text-sm text-gray-600 mt-2" },
            `Progress: ${userAnswers.filter(a => a?.userAnswer?.trim()).length}/10 questions answered`
          )
        )
      )
    )
  );
};

ReactDOM.render(React.createElement(TallyMarkApp), document.getElementById('root'));