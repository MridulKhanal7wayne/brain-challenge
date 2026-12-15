
const challenges = [
    {
        dayNumber: 1,
        games: [
            {
                category: "math",
                question: "What is 15% of 200?",
                options: [
                    { label: "A", text: "20" },
                    { label: "B", text: "25" },
                    { label: "C", text: "30" },
                    { label: "D", text: "35" }
                ],
                correctAnswer: "C",
                timer: 60
            },
            {
                category: "memory",
                question: "Which number is missing? 7, 2, 9, 4, 6, ?",
                options: [
                    { label: "A", text: "3" },
                    { label: "B", text: "8" },
                    { label: "C", text: "5" },
                    { label: "D", text: "1" }
                ],
                correctAnswer: "B",
                timer: 60
            },
            {
                category: "logic",
                question: "A farmer has 17 sheep. All but 9 run away. How many remain?",
                options: [
                    { label: "A", text: "8" },
                    { label: "B", text: "9" },
                    { label: "C", text: "17" },
                    { label: "D", text: "0" }
                ],
                correctAnswer: "B",
                timer: 90
            },
            {
                category: "pattern",
                question: "What comes next? 2, 6, 12, 20, 30, ?",
                options: [
                    { label: "A", text: "36" },
                    { label: "B", text: "40" },
                    { label: "C", text: "42" },
                    { label: "D", text: "44" }
                ],
                correctAnswer: "C",
                timer: 60
            },
            {
                category: "word",
                question: "Which word is the opposite of Scarce?",
                options: [
                    { label: "A", text: "Rare" },
                    { label: "B", text: "Limited" },
                    { label: "C", text: "Abundant" },
                    { label: "D", text: "Insufficient" }
                ],
                correctAnswer: "C",
                timer: 90
            }
        ]
    }
,

{
    dayNumber: 2,
    games: [
        {
            category: "math",
            question: "What is 25% of 320?",
            options: [
                { label: "A", text: "60" },
                { label: "B", text: "70" },
                { label: "C", text: "80" },
                { label: "D", text: "90" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "memory",
            question: "Remember this sequence: 4, 8, 2, 9, 5. What was the third number?",
            options: [
                { label: "A", text: "8" },
                { label: "B", text: "2" },
                { label: "C", text: "9" },
                { label: "D", text: "5" }
            ],
            correctAnswer: "B",
            timer: 60
        },
        {
            category: "logic",
            question: "If all roses are flowers and some flowers fade quickly, which statement must be true?",
            options: [
                { label: "A", text: "All roses fade quickly" },
                { label: "B", text: "Some roses fade quickly" },
                { label: "C", text: "All roses are flowers" },
                { label: "D", text: "No roses fade quickly" }
            ],
            correctAnswer: "C",
            timer: 90
        },
        {
            category: "pattern",
            question: "What comes next? 3, 6, 12, 24, ?",
            options: [
                { label: "A", text: "36" },
                { label: "B", text: "42" },
                { label: "C", text: "48" },
                { label: "D", text: "54" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "word",
            question: "Which word is closest in meaning to 'Reluctant'?",
            options: [
                { label: "A", text: "Unwilling" },
                { label: "B", text: "Excited" },
                { label: "C", text: "Confident" },
                { label: "D", text: "Eager" }
            ],
            correctAnswer: "A",
            timer: 90
        }
    ]
}
, 

{
    dayNumber: 3,
    games: [
        {
            category: "math",
            question: "A product costs ₹800. It is discounted by 15%. What is the final price?",
            options: [
                { label: "A", text: "₹660" },
                { label: "B", text: "₹680" },
                { label: "C", text: "₹700" },
                { label: "D", text: "₹720" }
            ],
            correctAnswer: "B",
            timer: 60
        },
        {
            category: "memory",
            question: "Remember this sequence: 6, 3, 8, 1, 9, 4. What was the fifth number?",
            options: [
                { label: "A", text: "1" },
                { label: "B", text: "8" },
                { label: "C", text: "9" },
                { label: "D", text: "4" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "logic",
            question: "A clock shows 3:15. What is the smaller angle between its hour and minute hands?",
            options: [
                { label: "A", text: "0°" },
                { label: "B", text: "7.5°" },
                { label: "C", text: "15°" },
                { label: "D", text: "22.5°" }
            ],
            correctAnswer: "B",
            timer: 90
        },
        {
            category: "pattern",
            question: "What comes next? 1, 4, 9, 16, 25, ?",
            options: [
                { label: "A", text: "30" },
                { label: "B", text: "32" },
                { label: "C", text: "36" },
                { label: "D", text: "49" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "word",
            question: "Choose the word closest in meaning to 'Meticulous'.",
            options: [
                { label: "A", text: "Careless" },
                { label: "B", text: "Detailed and careful" },
                { label: "C", text: "Impatient" },
                { label: "D", text: "Confused" }
            ],
            correctAnswer: "B",
            timer: 90
        }
    ]
}
, 

{
    dayNumber: 4,
    games: [
        {
            category: "math",
            question: "A shopkeeper buys an item for ₹1,200 and sells it for ₹1,500. What is the profit percentage?",
            options: [
                { label: "A", text: "20%" },
                { label: "B", text: "25%" },
                { label: "C", text: "30%" },
                { label: "D", text: "15%" }
            ],
            correctAnswer: "B",
            timer: 60
        },
        {
            category: "memory",
            question: "Remember this sequence: 5, 9, 2, 7, 4, 8, 1. What was the second number?",
            options: [
                { label: "A", text: "2" },
                { label: "B", text: "7" },
                { label: "C", text: "9" },
                { label: "D", text: "8" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "logic",
            question: "A father is 40 years old and his son is 10. After how many years will the father be twice as old as his son?",
            options: [
                { label: "A", text: "10 years" },
                { label: "B", text: "15 years" },
                { label: "C", text: "20 years" },
                { label: "D", text: "25 years" }
            ],
            correctAnswer: "C",
            timer: 90
        },
        {
            category: "pattern",
            question: "What comes next? 2, 5, 11, 23, 47, ?",
            options: [
                { label: "A", text: "94" },
                { label: "B", text: "95" },
                { label: "C", text: "96" },
                { label: "D", text: "97" }
            ],
            correctAnswer: "B",
            timer: 60
        },
        {
            category: "word",
            question: "Which word is the opposite of 'Expand'?",
            options: [
                { label: "A", text: "Increase" },
                { label: "B", text: "Enlarge" },
                { label: "C", text: "Contract" },
                { label: "D", text: "Extend" }
            ],
            correctAnswer: "C",
            timer: 90
        }
    ]
}
, 

{
    dayNumber: 5,
    games: [
        {
            category: "math",
            question: "A number is increased by 20% and becomes 240. What was the original number?",
            options: [
                { label: "A", text: "180" },
                { label: "B", text: "190" },
                { label: "C", text: "200" },
                { label: "D", text: "220" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "memory",
            question: "Remember this sequence: 8, 3, 6, 1, 9, 5, 2, 7. What was the sixth number?",
            options: [
                { label: "A", text: "1" },
                { label: "B", text: "5" },
                { label: "C", text: "9" },
                { label: "D", text: "2" }
            ],
            correctAnswer: "B",
            timer: 60
        },
        {
            category: "logic",
            question: "A train travels 60 km in 45 minutes. What is its average speed?",
            options: [
                { label: "A", text: "60 km/h" },
                { label: "B", text: "70 km/h" },
                { label: "C", text: "80 km/h" },
                { label: "D", text: "90 km/h" }
            ],
            correctAnswer: "C",
            timer: 90
        },
        {
            category: "pattern",
            question: "What comes next? 4, 9, 19, 39, 79, ?",
            options: [
                { label: "A", text: "149" },
                { label: "B", text: "158" },
                { label: "C", text: "159" },
                { label: "D", text: "169" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "word",
            question: "Which word means 'to make something less severe'?",
            options: [
                { label: "A", text: "Intensify" },
                { label: "B", text: "Alleviate" },
                { label: "C", text: "Aggravate" },
                { label: "D", text: "Escalate" }
            ],
            correctAnswer: "B",
            timer: 90
        }
    ]
}
, 

{
    dayNumber: 6,
    games: [
        {
            category: "math",
            question: "What is 3/5 of 250?",
            options: [
                { label: "A", text: "125" },
                { label: "B", text: "150" },
                { label: "C", text: "175" },
                { label: "D", text: "200" }
            ],
            correctAnswer: "B",
            timer: 60
        },
        {
            category: "memory",
            question: "Remember this sequence: 7, 2, 9, 4, 1, 8, 3, 6. What was the seventh number?",
            options: [
                { label: "A", text: "4" },
                { label: "B", text: "8" },
                { label: "C", text: "3" },
                { label: "D", text: "6" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "logic",
            question: "If 5 machines make 5 products in 5 minutes, how long will 100 machines take to make 100 products?",
            options: [
                { label: "A", text: "5 minutes" },
                { label: "B", text: "20 minutes" },
                { label: "C", text: "50 minutes" },
                { label: "D", text: "100 minutes" }
            ],
            correctAnswer: "A",
            timer: 90
        },
        {
            category: "pattern",
            question: "What comes next? 5, 10, 20, 40, 80, ?",
            options: [
                { label: "A", text: "120" },
                { label: "B", text: "140" },
                { label: "C", text: "160" },
                { label: "D", text: "180" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "word",
            question: "Which word is the opposite of 'Concise'?",
            options: [
                { label: "A", text: "Brief" },
                { label: "B", text: "Precise" },
                { label: "C", text: "Verbose" },
                { label: "D", text: "Simple" }
            ],
            correctAnswer: "C",
            timer: 90
        }
    ]
},
{
    dayNumber: 7,
    games: [
        {
            category: "math",
            question: "What is 30% of 450?",
            options: [
                { label: "A", text: "125" },
                { label: "B", text: "130" },
                { label: "C", text: "135" },
                { label: "D", text: "145" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "memory",
            question: "Remember this sequence: 3, 8, 1, 6, 9, 2, 5, 4. What was the fourth number?",
            options: [
                { label: "A", text: "1" },
                { label: "B", text: "6" },
                { label: "C", text: "9" },
                { label: "D", text: "2" }
            ],
            correctAnswer: "B",
            timer: 60
        },
        {
            category: "logic",
            question: "If today is Wednesday, what day will it be 100 days from now?",
            options: [
                { label: "A", text: "Thursday" },
                { label: "B", text: "Friday" },
                { label: "C", text: "Saturday" },
                { label: "D", text: "Sunday" }
            ],
            correctAnswer: "B",
            timer: 90
        },
        {
            category: "pattern",
            question: "What comes next? 1, 4, 10, 19, 31, ?",
            options: [
                { label: "A", text: "40" },
                { label: "B", text: "43" },
                { label: "C", text: "46" },
                { label: "D", text: "49" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "word",
            question: "Which word is closest in meaning to 'Obsolete'?",
            options: [
                { label: "A", text: "Modern" },
                { label: "B", text: "Outdated" },
                { label: "C", text: "Useful" },
                { label: "D", text: "Popular" }
            ],
            correctAnswer: "B",
            timer: 90
        }
    ]
},
{
    dayNumber: 8,
    games: [
        {
            category: "math",
            question: "Solve: 3x + 7 = 34. What is x?",
            options: [
                { label: "A", text: "7" },
                { label: "B", text: "8" },
                { label: "C", text: "9" },
                { label: "D", text: "10" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "memory",
            question: "Remember this sequence: 9, 4, 7, 2, 8, 5, 1, 6. What was the fifth number?",
            options: [
                { label: "A", text: "2" },
                { label: "B", text: "8" },
                { label: "C", text: "5" },
                { label: "D", text: "1" }
            ],
            correctAnswer: "B",
            timer: 60
        },
        {
            category: "logic",
            question: "Two fathers and two sons go fishing. Each catches one fish, but they catch only three fish in total. How is this possible?",
            options: [
                { label: "A", text: "One fish was shared" },
                { label: "B", text: "There were only three people" },
                { label: "C", text: "One person caught two fish" },
                { label: "D", text: "One person did not catch a fish" }
            ],
            correctAnswer: "B",
            timer: 90
        },
        {
            category: "pattern",
            question: "What comes next? 2, 3, 5, 8, 12, 17, ?",
            options: [
                { label: "A", text: "21" },
                { label: "B", text: "22" },
                { label: "C", text: "23" },
                { label: "D", text: "24" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "word",
            question: "What does 'Ambiguous' mean?",
            options: [
                { label: "A", text: "Easy to understand" },
                { label: "B", text: "Unclear or having multiple meanings" },
                { label: "C", text: "Completely correct" },
                { label: "D", text: "Very important" }
            ],
            correctAnswer: "B",
            timer: 90
        }
    ]
},
{
    dayNumber: 9,
    games: [
        {
            category: "math",
            question: "40% of a number is 96. What is the number?",
            options: [
                { label: "A", text: "200" },
                { label: "B", text: "220" },
                { label: "C", text: "240" },
                { label: "D", text: "260" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "memory",
            question: "Remember this sequence: 5, 1, 8, 3, 7, 2, 9, 4. What was the second-last number?",
            options: [
                { label: "A", text: "2" },
                { label: "B", text: "9" },
                { label: "C", text: "7" },
                { label: "D", text: "4" }
            ],
            correctAnswer: "B",
            timer: 60
        },
        {
            category: "logic",
            question: "A is taller than B. B is taller than C. Who is the shortest?",
            options: [
                { label: "A", text: "A" },
                { label: "B", text: "B" },
                { label: "C", text: "C" },
                { label: "D", text: "Cannot be determined" }
            ],
            correctAnswer: "C",
            timer: 90
        },
        {
            category: "pattern",
            question: "What comes next? 100, 96, 88, 76, 60, ?",
            options: [
                { label: "A", text: "44" },
                { label: "B", text: "42" },
                { label: "C", text: "40" },
                { label: "D", text: "38" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "word",
            question: "Which word is closest in meaning to 'Benevolent'?",
            options: [
                { label: "A", text: "Selfish" },
                { label: "B", text: "Kind and generous" },
                { label: "C", text: "Angry" },
                { label: "D", text: "Careless" }
            ],
            correctAnswer: "B",
            timer: 90
        }
    ]
},
{
    dayNumber: 10,
    games: [
        {
            category: "math",
            question: "The average of five numbers is 20. Four numbers are 12, 18, 20 and 25. What is the fifth number?",
            options: [
                { label: "A", text: "20" },
                { label: "B", text: "22" },
                { label: "C", text: "25" },
                { label: "D", text: "28" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "memory",
            question: "Remember this sequence: 6, 2, 9, 4, 1, 8, 3, 7, 5. What was the third number?",
            options: [
                { label: "A", text: "2" },
                { label: "B", text: "9" },
                { label: "C", text: "4" },
                { label: "D", text: "8" }
            ],
            correctAnswer: "B",
            timer: 60
        },
        {
            category: "logic",
            question: "You have three switches outside a closed room and one light bulb inside. Only one switch controls the bulb. You may enter the room once. How can you identify the correct switch?",
            options: [
                { label: "A", text: "Turn on all three switches" },
                { label: "B", text: "Use the bulb's heat as well as whether it is lit" },
                { label: "C", text: "Turn each switch on and off quickly" },
                { label: "D", text: "It is impossible" }
            ],
            correctAnswer: "B",
            timer: 90
        },
        {
            category: "pattern",
            question: "What comes next? 3, 8, 15, 24, 35, ?",
            options: [
                { label: "A", text: "44" },
                { label: "B", text: "46" },
                { label: "C", text: "48" },
                { label: "D", text: "50" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "word",
            question: "Which word is closest in meaning to 'Inevitable'?",
            options: [
                { label: "A", text: "Avoidable" },
                { label: "B", text: "Uncertain" },
                { label: "C", text: "Unavoidable" },
                { label: "D", text: "Optional" }
            ],
            correctAnswer: "C",
            timer: 90
        }
    ]
}
,

{
    dayNumber: 11,
    games: [
        {
            category: "math",
            question: "A number is reduced by 20% and becomes 360. What was the original number?",
            options: [
                { label: "A", text: "400" },
                { label: "B", text: "420" },
                { label: "C", text: "450" },
                { label: "D", text: "480" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "memory",
            question: "Remember this sequence: 4, 9, 2, 7, 1, 6, 3, 8, 5. What was the fourth number?",
            options: [
                { label: "A", text: "2" },
                { label: "B", text: "7" },
                { label: "C", text: "1" },
                { label: "D", text: "6" }
            ],
            correctAnswer: "B",
            timer: 60
        },
        {
            category: "logic",
            question: "A bat and a ball cost ₹110 in total. The bat costs ₹100 more than the ball. How much does the ball cost?",
            options: [
                { label: "A", text: "₹5" },
                { label: "B", text: "₹10" },
                { label: "C", text: "₹15" },
                { label: "D", text: "₹20" }
            ],
            correctAnswer: "A",
            timer: 90
        },
        {
            category: "pattern",
            question: "What comes next? 2, 6, 18, 54, ?",
            options: [
                { label: "A", text: "108" },
                { label: "B", text: "126" },
                { label: "C", text: "162" },
                { label: "D", text: "216" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "word",
            question: "Which word means 'to deliberately avoid someone or something'?",
            options: [
                { label: "A", text: "Embrace" },
                { label: "B", text: "Shun" },
                { label: "C", text: "Approach" },
                { label: "D", text: "Welcome" }
            ],
            correctAnswer: "B",
            timer: 90
        }
    ]
},
{
    dayNumber: 12,
    games: [
        {
            category: "math",
            question: "If 12 workers complete a job in 15 days, how many days will 20 workers take at the same rate?",
            options: [
                { label: "A", text: "8 days" },
                { label: "B", text: "9 days" },
                { label: "C", text: "10 days" },
                { label: "D", text: "12 days" }
            ],
            correctAnswer: "B",
            timer: 60
        },
        {
            category: "memory",
            question: "Remember this sequence: 8, 3, 6, 1, 9, 4, 2, 7, 5. What was the seventh number?",
            options: [
                { label: "A", text: "4" },
                { label: "B", text: "2" },
                { label: "C", text: "7" },
                { label: "D", text: "5" }
            ],
            correctAnswer: "B",
            timer: 60
        },
        {
            category: "logic",
            question: "A farmer has chickens and rabbits. There are 10 heads and 28 legs. How many rabbits are there?",
            options: [
                { label: "A", text: "3" },
                { label: "B", text: "4" },
                { label: "C", text: "5" },
                { label: "D", text: "6" }
            ],
            correctAnswer: "B",
            timer: 90
        },
        {
            category: "pattern",
            question: "What comes next? 1, 2, 6, 24, 120, ?",
            options: [
                { label: "A", text: "240" },
                { label: "B", text: "360" },
                { label: "C", text: "600" },
                { label: "D", text: "720" }
            ],
            correctAnswer: "D",
            timer: 60
        },
        {
            category: "word",
            question: "Which word is closest in meaning to 'Pragmatic'?",
            options: [
                { label: "A", text: "Practical" },
                { label: "B", text: "Emotional" },
                { label: "C", text: "Imaginary" },
                { label: "D", text: "Careless" }
            ],
            correctAnswer: "A",
            timer: 90
        }
    ]
},
{
    dayNumber: 13,
    games: [
        {
            category: "math",
            question: "An investment of ₹5,000 earns simple interest at 8% per year. What is the total amount after 3 years?",
            options: [
                { label: "A", text: "₹5,800" },
                { label: "B", text: "₹6,000" },
                { label: "C", text: "₹6,200" },
                { label: "D", text: "₹6,400" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "memory",
            question: "Remember this sequence: 2, 7, 4, 9, 1, 8, 5, 3, 6. What was the second-last number?",
            options: [
                { label: "A", text: "8" },
                { label: "B", text: "5" },
                { label: "C", text: "3" },
                { label: "D", text: "6" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "logic",
            question: "You have 8 identical-looking balls. One is heavier. What is the minimum number of balance-scale weighings needed to guarantee finding it?",
            options: [
                { label: "A", text: "1" },
                { label: "B", text: "2" },
                { label: "C", text: "3" },
                { label: "D", text: "4" }
            ],
            correctAnswer: "B",
            timer: 90
        },
        {
            category: "pattern",
            question: "What comes next? 7, 14, 28, 56, ?",
            options: [
                { label: "A", text: "84" },
                { label: "B", text: "98" },
                { label: "C", text: "112" },
                { label: "D", text: "120" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "word",
            question: "Which word means 'a person who can use both hands equally well'?",
            options: [
                { label: "A", text: "Ambidextrous" },
                { label: "B", text: "Ambiguous" },
                { label: "C", text: "Anonymous" },
                { label: "D", text: "Amphibious" }
            ],
            correctAnswer: "A",
            timer: 90
        }
    ]
},
{
    dayNumber: 14,
    games: [
        {
            category: "math",
            question: "A car travels 180 km using 12 litres of fuel. How far can it travel using 20 litres at the same efficiency?",
            options: [
                { label: "A", text: "240 km" },
                { label: "B", text: "270 km" },
                { label: "C", text: "300 km" },
                { label: "D", text: "320 km" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "memory",
            question: "Remember this sequence: 9, 2, 5, 8, 3, 1, 7, 4, 6. What was the third number?",
            options: [
                { label: "A", text: "2" },
                { label: "B", text: "5" },
                { label: "C", text: "8" },
                { label: "D", text: "3" }
            ],
            correctAnswer: "B",
            timer: 60
        },
        {
            category: "logic",
            question: "Three boxes are labelled Apples, Oranges, and Mixed. Every label is incorrect. You may take one fruit from one box. Which box should you choose to identify all three correctly?",
            options: [
                { label: "A", text: "Apples" },
                { label: "B", text: "Oranges" },
                { label: "C", text: "Mixed" },
                { label: "D", text: "Any box" }
            ],
            correctAnswer: "C",
            timer: 90
        },
        {
            category: "pattern",
            question: "What comes next? 2, 5, 10, 17, 26, ?",
            options: [
                { label: "A", text: "35" },
                { label: "B", text: "36" },
                { label: "C", text: "37" },
                { label: "D", text: "38" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "word",
            question: "Which word means 'to make an idea or statement clearer'?",
            options: [
                { label: "A", text: "Obscure" },
                { label: "B", text: "Elucidate" },
                { label: "C", text: "Complicate" },
                { label: "D", text: "Conceal" }
            ],
            correctAnswer: "B",
            timer: 90
        }
    ]
},
{
    dayNumber: 15,
    games: [
        {
            category: "math",
            question: "A sum of ₹10,000 is invested at 10% compound interest annually. What is the amount after 2 years?",
            options: [
                { label: "A", text: "₹11,000" },
                { label: "B", text: "₹12,000" },
                { label: "C", text: "₹12,100" },
                { label: "D", text: "₹12,200" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "memory",
            question: "Remember this sequence: 3, 9, 1, 6, 4, 8, 2, 7, 5, 0. What was the eighth number?",
            options: [
                { label: "A", text: "4" },
                { label: "B", text: "8" },
                { label: "C", text: "2" },
                { label: "D", text: "7" }
            ],
            correctAnswer: "D",
            timer: 60
        },
        {
            category: "logic",
            question: "A man looks at a photograph and says: 'Brothers and sisters I have none, but that man's father is my father's son.' Who is in the photograph?",
            options: [
                { label: "A", text: "His father" },
                { label: "B", text: "His son" },
                { label: "C", text: "His grandfather" },
                { label: "D", text: "His uncle" }
            ],
            correctAnswer: "B",
            timer: 90
        },
        {
            category: "pattern",
            question: "What comes next? 1, 8, 27, 64, 125, ?",
            options: [
                { label: "A", text: "196" },
                { label: "B", text: "216" },
                { label: "C", text: "225" },
                { label: "D", text: "256" }
            ],
            correctAnswer: "B",
            timer: 60
        },
        {
            category: "word",
            question: "Which word means 'to deliberately make something seem less important'?",
            options: [
                { label: "A", text: "Exaggerate" },
                { label: "B", text: "Understate" },
                { label: "C", text: "Emphasize" },
                { label: "D", text: "Magnify" }
            ],
            correctAnswer: "B",
            timer: 90
        }
    ]
}
,

{
    dayNumber: 16,
    games: [
        {
            category: "math",
            question: "A shop offers two successive discounts of 10% and 20% on an item priced at ₹2,000. What is the final price?",
            options: [
                { label: "A", text: "₹1,400" },
                { label: "B", text: "₹1,440" },
                { label: "C", text: "₹1,500" },
                { label: "D", text: "₹1,600" }
            ],
            correctAnswer: "B",
            timer: 60
        },
        {
            category: "memory",
            question: "Remember this sequence: 4, 8, 1, 6, 3, 9, 2, 7, 5, 0. What was the sixth number?",
            options: [
                { label: "A", text: "3" },
                { label: "B", text: "9" },
                { label: "C", text: "2" },
                { label: "D", text: "7" }
            ],
            correctAnswer: "B",
            timer: 60
        },
        {
            category: "logic",
            question: "A snail climbs a 10-metre wall. Each day it climbs 3 metres and each night it slips down 2 metres. How many days will it take to reach the top?",
            options: [
                { label: "A", text: "7 days" },
                { label: "B", text: "8 days" },
                { label: "C", text: "9 days" },
                { label: "D", text: "10 days" }
            ],
            correctAnswer: "B",
            timer: 90
        },
        {
            category: "pattern",
            question: "What comes next? 6, 13, 27, 55, 111, ?",
            options: [
                { label: "A", text: "221" },
                { label: "B", text: "222" },
                { label: "C", text: "223" },
                { label: "D", text: "224" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "word",
            question: "Which word means 'lasting for a very short time'?",
            options: [
                { label: "A", text: "Permanent" },
                { label: "B", text: "Eternal" },
                { label: "C", text: "Ephemeral" },
                { label: "D", text: "Constant" }
            ],
            correctAnswer: "C",
            timer: 90
        }
    ]
},
{
    dayNumber: 17,
    games: [
        {
            category: "math",
            question: "The ratio of two numbers is 3:5 and their sum is 64. What is the larger number?",
            options: [
                { label: "A", text: "24" },
                { label: "B", text: "32" },
                { label: "C", text: "40" },
                { label: "D", text: "48" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "memory",
            question: "Remember this sequence: 7, 2, 9, 4, 1, 8, 5, 3, 6, 0. What was the third-last number?",
            options: [
                { label: "A", text: "8" },
                { label: "B", text: "5" },
                { label: "C", text: "3" },
                { label: "D", text: "6" }
            ],
            correctAnswer: "B",
            timer: 60
        },
        {
            category: "logic",
            question: "There are 6 people at a meeting. Each person shakes hands with every other person exactly once. How many handshakes occur?",
            options: [
                { label: "A", text: "12" },
                { label: "B", text: "15" },
                { label: "C", text: "18" },
                { label: "D", text: "30" }
            ],
            correctAnswer: "B",
            timer: 90
        },
        {
            category: "pattern",
            question: "What comes next? 2, 12, 36, 80, 150, ?",
            options: [
                { label: "A", text: "240" },
                { label: "B", text: "252" },
                { label: "C", text: "260" },
                { label: "D", text: "280" }
            ],
            correctAnswer: "B",
            timer: 60
        },
        {
            category: "word",
            question: "Which word means 'to praise someone or something highly'?",
            options: [
                { label: "A", text: "Condemn" },
                { label: "B", text: "Laud" },
                { label: "C", text: "Criticize" },
                { label: "D", text: "Reject" }
            ],
            correctAnswer: "B",
            timer: 90
        }
    ]
},
{
    dayNumber: 18,
    games: [
        {
            category: "math",
            question: "A sum of ₹8,000 is invested at 5% compound interest annually. What is the amount after 2 years?",
            options: [
                { label: "A", text: "₹8,400" },
                { label: "B", text: "₹8,800" },
                { label: "C", text: "₹8,820" },
                { label: "D", text: "₹9,000" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "memory",
            question: "Remember this sequence: 5, 1, 8, 3, 9, 2, 6, 4, 7, 0. What was the fourth number?",
            options: [
                { label: "A", text: "8" },
                { label: "B", text: "3" },
                { label: "C", text: "9" },
                { label: "D", text: "2" }
            ],
            correctAnswer: "B",
            timer: 60
        },
        {
            category: "logic",
            question: "A clock gains 5 minutes every hour. If it is correct at noon, what time will it show when the actual time is 6 PM?",
            options: [
                { label: "A", text: "6:15 PM" },
                { label: "B", text: "6:25 PM" },
                { label: "C", text: "6:30 PM" },
                { label: "D", text: "6:35 PM" }
            ],
            correctAnswer: "C",
            timer: 90
        },
        {
            category: "pattern",
            question: "What comes next? 1, 5, 14, 30, 55, ?",
            options: [
                { label: "A", text: "81" },
                { label: "B", text: "91" },
                { label: "C", text: "95" },
                { label: "D", text: "101" }
            ],
            correctAnswer: "B",
            timer: 60
        },
        {
            category: "word",
            question: "Which word means 'to express strong disapproval'?",
            options: [
                { label: "A", text: "Commend" },
                { label: "B", text: "Reprimand" },
                { label: "C", text: "Appreciate" },
                { label: "D", text: "Celebrate" }
            ],
            correctAnswer: "B",
            timer: 90
        }
    ]
},
{
    dayNumber: 19,
    games: [
        {
            category: "math",
            question: "A tank is filled by one pipe in 6 hours and emptied by another pipe in 9 hours. If both are opened together, how long will it take to fill the empty tank?",
            options: [
                { label: "A", text: "12 hours" },
                { label: "B", text: "15 hours" },
                { label: "C", text: "18 hours" },
                { label: "D", text: "20 hours" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "memory",
            question: "Remember this sequence: 9, 4, 1, 7, 3, 8, 2, 6, 5, 0. What was the fifth number?",
            options: [
                { label: "A", text: "7" },
                { label: "B", text: "3" },
                { label: "C", text: "8" },
                { label: "D", text: "2" }
            ],
            correctAnswer: "B",
            timer: 60
        },
        {
            category: "logic",
            question: "A box contains 5 red, 4 blue and 3 green balls. What is the minimum number of balls you must draw without looking to guarantee at least two balls of the same colour?",
            options: [
                { label: "A", text: "3" },
                { label: "B", text: "4" },
                { label: "C", text: "5" },
                { label: "D", text: "6" }
            ],
            correctAnswer: "B",
            timer: 90
        },
        {
            category: "pattern",
            question: "What comes next? 3, 7, 15, 31, 63, ?",
            options: [
                { label: "A", text: "125" },
                { label: "B", text: "126" },
                { label: "C", text: "127" },
                { label: "D", text: "128" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "word",
            question: "Which word means 'a statement that appears contradictory but may reveal a truth'?",
            options: [
                { label: "A", text: "Paradox" },
                { label: "B", text: "Metaphor" },
                { label: "C", text: "Simile" },
                { label: "D", text: "Analogy" }
            ],
            correctAnswer: "A",
            timer: 90
        }
    ]
},
{
    dayNumber: 20,
    games: [
        {
            category: "math",
            question: "A person completes 3/8 of a journey in 90 minutes. At the same speed, how long will the entire journey take?",
            options: [
                { label: "A", text: "3 hours" },
                { label: "B", text: "3.5 hours" },
                { label: "C", text: "4 hours" },
                { label: "D", text: "4.5 hours" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "memory",
            question: "Remember this sequence: 6, 2, 9, 5, 1, 7, 3, 8, 4, 0. What was the second number from the end?",
            options: [
                { label: "A", text: "8" },
                { label: "B", text: "4" },
                { label: "C", text: "0" },
                { label: "D", text: "3" }
            ],
            correctAnswer: "B",
            timer: 60
        },
        {
            category: "logic",
            question: "A father is three times as old as his son. In 12 years, he will be twice as old as his son. How old is the son now?",
            options: [
                { label: "A", text: "10 years" },
                { label: "B", text: "12 years" },
                { label: "C", text: "14 years" },
                { label: "D", text: "16 years" }
            ],
            correctAnswer: "B",
            timer: 90
        },
        {
            category: "pattern",
            question: "What comes next? 4, 10, 22, 46, 94, ?",
            options: [
                { label: "A", text: "186" },
                { label: "B", text: "188" },
                { label: "C", text: "190" },
                { label: "D", text: "192" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "word",
            question: "Which word means 'to make something easier to understand by using examples'?",
            options: [
                { label: "A", text: "Obscure" },
                { label: "B", text: "Illustrate" },
                { label: "C", text: "Conceal" },
                { label: "D", text: "Complicate" }
            ],
            correctAnswer: "B",
            timer: 90
        }
    ]
},

{
    dayNumber: 21,
    games: [
        {
            category: "math",
            question: "A number is increased by 25% and then reduced by 20%. What is the overall percentage change?",
            options: [
                { label: "A", text: "5% increase" },
                { label: "B", text: "5% decrease" },
                { label: "C", text: "No change" },
                { label: "D", text: "10% increase" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "memory",
            question: "Remember this sequence: 8, 2, 5, 9, 1, 6, 3, 7, 4, 0. What was the sixth number?",
            options: [
                { label: "A", text: "9" },
                { label: "B", text: "1" },
                { label: "C", text: "6" },
                { label: "D", text: "3" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "logic",
            question: "If all A are B, and all B are C, which statement must be true?",
            options: [
                { label: "A", text: "All C are A" },
                { label: "B", text: "All A are C" },
                { label: "C", text: "Some A are not C" },
                { label: "D", text: "No A are C" }
            ],
            correctAnswer: "B",
            timer: 90
        },
        {
            category: "pattern",
            question: "What comes next? 2, 7, 17, 37, 77, ?",
            options: [
                { label: "A", text: "147" },
                { label: "B", text: "150" },
                { label: "C", text: "157" },
                { label: "D", text: "167" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "word",
            question: "Which word means 'to make something worse'?",
            options: [
                { label: "A", text: "Ameliorate" },
                { label: "B", text: "Exacerbate" },
                { label: "C", text: "Alleviate" },
                { label: "D", text: "Improve" }
            ],
            correctAnswer: "B",
            timer: 90
        }
    ]
},
{
    dayNumber: 22,
    games: [
        {
            category: "math",
            question: "The average of 8 numbers is 24. If one number, 32, is removed, what is the average of the remaining numbers?",
            options: [
                { label: "A", text: "22" },
                { label: "B", text: "22.86" },
                { label: "C", text: "23" },
                { label: "D", text: "24" }
            ],
            correctAnswer: "B",
            timer: 60
        },
        {
            category: "memory",
            question: "Remember this sequence: 3, 8, 1, 5, 9, 2, 7, 4, 6, 0. What was the third-last number?",
            options: [
                { label: "A", text: "2" },
                { label: "B", text: "7" },
                { label: "C", text: "4" },
                { label: "D", text: "6" }
            ],
            correctAnswer: "B",
            timer: 60
        },
        {
            category: "logic",
            question: "A farmer has 20 animals consisting of chickens and cows. Together they have 56 legs. How many cows are there?",
            options: [
                { label: "A", text: "6" },
                { label: "B", text: "8" },
                { label: "C", text: "10" },
                { label: "D", text: "12" }
            ],
            correctAnswer: "B",
            timer: 90
        },
        {
            category: "pattern",
            question: "What comes next? 1, 4, 13, 40, 121, ?",
            options: [
                { label: "A", text: "242" },
                { label: "B", text: "343" },
                { label: "C", text: "364" },
                { label: "D", text: "400" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "word",
            question: "Which word means 'having or showing great knowledge and learning'?",
            options: [
                { label: "A", text: "Ignorant" },
                { label: "B", text: "Erudite" },
                { label: "C", text: "Naive" },
                { label: "D", text: "Careless" }
            ],
            correctAnswer: "B",
            timer: 90
        }
    ]
},
{
    dayNumber: 23,
    games: [
        {
            category: "math",
            question: "A person spends 35% of their salary on rent and 25% on food. If they save ₹16,000, what is their salary?",
            options: [
                { label: "A", text: "₹32,000" },
                { label: "B", text: "₹36,000" },
                { label: "C", text: "₹40,000" },
                { label: "D", text: "₹45,000" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "memory",
            question: "Remember this sequence: 6, 1, 9, 3, 8, 4, 2, 7, 5, 0. What was the fourth number?",
            options: [
                { label: "A", text: "9" },
                { label: "B", text: "3" },
                { label: "C", text: "8" },
                { label: "D", text: "4" }
            ],
            correctAnswer: "B",
            timer: 60
        },
        {
            category: "logic",
            question: "Five people can complete a task in 12 days. At the same rate, how many days will 10 people take?",
            options: [
                { label: "A", text: "4 days" },
                { label: "B", text: "5 days" },
                { label: "C", text: "6 days" },
                { label: "D", text: "8 days" }
            ],
            correctAnswer: "C",
            timer: 90
        },
        {
            category: "pattern",
            question: "What comes next? 11, 22, 44, 88, ?",
            options: [
                { label: "A", text: "166" },
                { label: "B", text: "172" },
                { label: "C", text: "176" },
                { label: "D", text: "188" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "word",
            question: "Which word means 'someone who speaks many languages'?",
            options: [
                { label: "A", text: "Monolingual" },
                { label: "B", text: "Polyglot" },
                { label: "C", text: "Linguist" },
                { label: "D", text: "Translator" }
            ],
            correctAnswer: "B",
            timer: 90
        }
    ]
},
{
    dayNumber: 24,
    games: [
        {
            category: "math",
            question: "A train 150 metres long crosses a pole in 10 seconds. What is its speed in km/h?",
            options: [
                { label: "A", text: "45 km/h" },
                { label: "B", text: "50 km/h" },
                { label: "C", text: "54 km/h" },
                { label: "D", text: "60 km/h" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "memory",
            question: "Remember this sequence: 2, 9, 4, 7, 1, 8, 5, 3, 6, 0. What was the second number?",
            options: [
                { label: "A", text: "4" },
                { label: "B", text: "9" },
                { label: "C", text: "7" },
                { label: "D", text: "1" }
            ],
            correctAnswer: "B",
            timer: 60
        },
        {
            category: "logic",
            question: "Three friends have different ages. Alex is older than Ben. Chris is younger than Ben. Who is the oldest?",
            options: [
                { label: "A", text: "Alex" },
                { label: "B", text: "Ben" },
                { label: "C", text: "Chris" },
                { label: "D", text: "Cannot be determined" }
            ],
            correctAnswer: "A",
            timer: 90
        },
        {
            category: "pattern",
            question: "What comes next? 2, 3, 5, 9, 17, 33, ?",
            options: [
                { label: "A", text: "49" },
                { label: "B", text: "57" },
                { label: "C", text: "65" },
                { label: "D", text: "67" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "word",
            question: "Which word means 'to strongly desire or wish for something'?",
            options: [
                { label: "A", text: "Abhor" },
                { label: "B", text: "Covet" },
                { label: "C", text: "Reject" },
                { label: "D", text: "Dismiss" }
            ],
            correctAnswer: "B",
            timer: 90
        }
    ]
},
{
    dayNumber: 25,
    games: [
        {
            category: "math",
            question: "A sum doubles in 8 years under simple interest. What is the annual rate of interest?",
            options: [
                { label: "A", text: "10%" },
                { label: "B", text: "12.5%" },
                { label: "C", text: "15%" },
                { label: "D", text: "20%" }
            ],
            correctAnswer: "B",
            timer: 60
        },
        {
            category: "memory",
            question: "Remember this sequence: 7, 3, 9, 1, 6, 2, 8, 4, 5, 0. What was the seventh number?",
            options: [
                { label: "A", text: "2" },
                { label: "B", text: "8" },
                { label: "C", text: "4" },
                { label: "D", text: "5" }
            ],
            correctAnswer: "B",
            timer: 60
        },
        {
            category: "logic",
            question: "A drawer contains 10 black socks and 10 white socks. In complete darkness, what is the minimum number of socks you must take to guarantee a matching pair?",
            options: [
                { label: "A", text: "2" },
                { label: "B", text: "3" },
                { label: "C", text: "4" },
                { label: "D", text: "5" }
            ],
            correctAnswer: "B",
            timer: 90
        },
        {
            category: "pattern",
            question: "What comes next? 1, 2, 5, 14, 41, ?",
            options: [
                { label: "A", text: "82" },
                { label: "B", text: "100" },
                { label: "C", text: "122" },
                { label: "D", text: "125" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "word",
            question: "Which word means 'impossible to understand or interpret'?",
            options: [
                { label: "A", text: "Transparent" },
                { label: "B", text: "Incomprehensible" },
                { label: "C", text: "Obvious" },
                { label: "D", text: "Explicit" }
            ],
            correctAnswer: "B",
            timer: 90
        }
    ]
},


{
    dayNumber: 26,
    games: [
        {
            category: "math",
            question: "A and B invest ₹12,000 and ₹18,000 respectively in a business. If the total profit is ₹15,000, what is B's share?",
            options: [
                { label: "A", text: "₹6,000" },
                { label: "B", text: "₹7,500" },
                { label: "C", text: "₹9,000" },
                { label: "D", text: "₹10,000" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "memory",
            question: "Remember this sequence: 9, 3, 7, 1, 5, 8, 2, 6, 4, 0. What was the fifth number?",
            options: [
                { label: "A", text: "1" },
                { label: "B", text: "5" },
                { label: "C", text: "8" },
                { label: "D", text: "2" }
            ],
            correctAnswer: "B",
            timer: 60
        },
        {
            category: "logic",
            question: "A man has 4 daughters. Each daughter has one brother. How many children does he have?",
            options: [
                { label: "A", text: "4" },
                { label: "B", text: "5" },
                { label: "C", text: "8" },
                { label: "D", text: "9" }
            ],
            correctAnswer: "B",
            timer: 90
        },
        {
            category: "pattern",
            question: "What comes next? 2, 10, 30, 68, 130, ?",
            options: [
                { label: "A", text: "200" },
                { label: "B", text: "210" },
                { label: "C", text: "222" },
                { label: "D", text: "230" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "word",
            question: "Which word means 'to avoid or prevent something before it happens'?",
            options: [
                { label: "A", text: "Instigate" },
                { label: "B", text: "Avert" },
                { label: "C", text: "Provoke" },
                { label: "D", text: "Initiate" }
            ],
            correctAnswer: "B",
            timer: 90
        }
    ]
},
{
    dayNumber: 27,
    games: [
        {
            category: "math",
            question: "A person spends 40% of their income and saves ₹18,000. What is their monthly income?",
            options: [
                { label: "A", text: "₹25,000" },
                { label: "B", text: "₹28,000" },
                { label: "C", text: "₹30,000" },
                { label: "D", text: "₹32,000" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "memory",
            question: "Remember this sequence: 4, 9, 2, 8, 1, 6, 3, 7, 5, 0. What was the eighth number?",
            options: [
                { label: "A", text: "6" },
                { label: "B", text: "3" },
                { label: "C", text: "7" },
                { label: "D", text: "5" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "logic",
            question: "If yesterday was two days before Thursday, what day is today?",
            options: [
                { label: "A", text: "Tuesday" },
                { label: "B", text: "Wednesday" },
                { label: "C", text: "Thursday" },
                { label: "D", text: "Friday" }
            ],
            correctAnswer: "B",
            timer: 90
        },
        {
            category: "pattern",
            question: "What comes next? 4, 7, 13, 25, 49, ?",
            options: [
                { label: "A", text: "89" },
                { label: "B", text: "95" },
                { label: "C", text: "97" },
                { label: "D", text: "99" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "word",
            question: "Which word means 'to carefully examine or investigate'?",
            options: [
                { label: "A", text: "Scrutinize" },
                { label: "B", text: "Ignore" },
                { label: "C", text: "Neglect" },
                { label: "D", text: "Dismiss" }
            ],
            correctAnswer: "A",
            timer: 90
        }
    ]
},
{
    dayNumber: 28,
    games: [
        {
            category: "math",
            question: "A vessel contains 60 litres of a milk-water mixture in the ratio 2:1. How much water must be added to make the ratio 1:1?",
            options: [
                { label: "A", text: "10 litres" },
                { label: "B", text: "15 litres" },
                { label: "C", text: "20 litres" },
                { label: "D", text: "30 litres" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "memory",
            question: "Remember this sequence: 1, 8, 3, 9, 2, 7, 4, 6, 5, 0. What was the third-last number?",
            options: [
                { label: "A", text: "7" },
                { label: "B", text: "4" },
                { label: "C", text: "6" },
                { label: "D", text: "5" }
            ],
            correctAnswer: "B",
            timer: 60
        },
        {
            category: "logic",
            question: "You have two ropes. Each takes exactly one hour to burn, but they burn unevenly. How can you measure 45 minutes?",
            options: [
                { label: "A", text: "Light one rope at both ends and the other at one end; when the first finishes, light the other end of the second" },
                { label: "B", text: "Light both ropes at one end" },
                { label: "C", text: "Cut one rope in half" },
                { label: "D", text: "Light both ropes at both ends" }
            ],
            correctAnswer: "A",
            timer: 90
        },
        {
            category: "pattern",
            question: "What comes next? 1, 3, 7, 15, 31, 63, ?",
            options: [
                { label: "A", text: "95" },
                { label: "B", text: "111" },
                { label: "C", text: "127" },
                { label: "D", text: "129" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "word",
            question: "Which word means 'a person who doubts accepted beliefs or claims'?",
            options: [
                { label: "A", text: "Believer" },
                { label: "B", text: "Skeptic" },
                { label: "C", text: "Optimist" },
                { label: "D", text: "Idealist" }
            ],
            correctAnswer: "B",
            timer: 90
        }
    ]
},
{
    dayNumber: 29,
    games: [
        {
            category: "math",
            question: "A sum of ₹20,000 is invested at 10% compound interest annually. What is the compound interest earned after 3 years?",
            options: [
                { label: "A", text: "₹6,000" },
                { label: "B", text: "₹6,200" },
                { label: "C", text: "₹6,620" },
                { label: "D", text: "₹7,000" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "memory",
            question: "Remember this sequence: 8, 1, 6, 3, 9, 4, 2, 7, 5, 0. What was the fourth number?",
            options: [
                { label: "A", text: "6" },
                { label: "B", text: "3" },
                { label: "C", text: "9" },
                { label: "D", text: "4" }
            ],
            correctAnswer: "B",
            timer: 60
        },
        {
            category: "logic",
            question: "A person has 9 identical-looking coins. One coin is lighter than the others. What is the minimum number of balance-scale weighings needed to guarantee finding it?",
            options: [
                { label: "A", text: "1" },
                { label: "B", text: "2" },
                { label: "C", text: "3" },
                { label: "D", text: "4" }
            ],
            correctAnswer: "B",
            timer: 90
        },
        {
            category: "pattern",
            question: "What comes next? 2, 9, 28, 65, 126, ?",
            options: [
                { label: "A", text: "180" },
                { label: "B", text: "196" },
                { label: "C", text: "217" },
                { label: "D", text: "225" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "word",
            question: "Which word means 'to deliberately use fewer words than necessary'?",
            options: [
                { label: "A", text: "Verbose" },
                { label: "B", text: "Terse" },
                { label: "C", text: "Elaborate" },
                { label: "D", text: "Repetitive" }
            ],
            correctAnswer: "B",
            timer: 90
        }
    ]
},
{
    dayNumber: 30,
    games: [
        {
            category: "math",
            question: "A trader marks an item 40% above its cost price and then offers a 15% discount. What is the profit percentage?",
            options: [
                { label: "A", text: "15%" },
                { label: "B", text: "19%" },
                { label: "C", text: "20%" },
                { label: "D", text: "25%" }
            ],
            correctAnswer: "B",
            timer: 60
        },
        {
            category: "memory",
            question: "Remember this sequence: 7, 2, 9, 4, 1, 8, 3, 6, 5, 0. What was the seventh number?",
            options: [
                { label: "A", text: "1" },
                { label: "B", text: "8" },
                { label: "C", text: "3" },
                { label: "D", text: "6" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "logic",
            question: "There are 100 lockers, all initially closed. Person 1 toggles every locker, person 2 toggles every second locker, person 3 every third locker, and so on up to person 100. Which lockers remain open?",
            options: [
                { label: "A", text: "All even-numbered lockers" },
                { label: "B", text: "Prime-numbered lockers" },
                { label: "C", text: "Perfect-square-numbered lockers" },
                { label: "D", text: "All odd-numbered lockers" }
            ],
            correctAnswer: "C",
            timer: 90
        },
        {
            category: "pattern",
            question: "What comes next? 1, 4, 10, 22, 46, 94, ?",
            options: [
                { label: "A", text: "186" },
                { label: "B", text: "188" },
                { label: "C", text: "190" },
                { label: "D", text: "192" }
            ],
            correctAnswer: "C",
            timer: 60
        },
        {
            category: "word",
            question: "Which word means 'the ability to recover quickly from difficulties'?",
            options: [
                { label: "A", text: "Fragility" },
                { label: "B", text: "Resilience" },
                { label: "C", text: "Weakness" },
                { label: "D", text: "Hesitation" }
            ],
            correctAnswer: "B",
            timer: 90
        }
    ]
}

];


module.exports = challenges;
