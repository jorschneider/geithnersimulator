// Game State
let gameState = {
    funds: 75, // Billion dollars
    politicalCapital: 50, // 0-100
    marketConfidence: 60, // 0-100
    publicSupport: 30, // 0-100
    currentScene: 0,
    choices: [],
    path: '' // Track player's overall strategy
};

// Scene Data
const scenes = [
    {
        id: 0,
        title: "The Oval Office - First Briefing",
        content: `
            <div class="scene-text">
                <p>You're sitting in the Roosevelt Room with President Obama, Rahm Emanuel, and Larry Summers. The President looks grim.</p>
                <p><strong>President Obama:</strong> "Tim, we're getting killed on this housing thing. We saved Wall Street, but people are losing their homes. What's your plan?"</p>
                <p><strong>Rahm Emanuel:</strong> "The base is furious. Elizabeth Warren is going on every talk show. We need something big."</p>
                <p>You have preliminary analysis from your team. Three broad approaches emerge:</p>
            </div>
            <div class="scene-data">
                <h4>Available Resources</h4>
                <ul>
                    <li><strong>Remaining TARP Authority:</strong> ~$75 billion available</li>
                    <li><strong>Technical Challenge:</strong> Identifying who deserves help vs. who speculated</li>
                    <li><strong>Legal Constraints:</strong> Limited authority to force banks to modify loans</li>
                    <li><strong>Time Pressure:</strong> Foreclosures accelerating, political pressure mounting</li>
                </ul>
            </div>
        `,
        advisors: [
            {
                name: "Elizabeth Warren",
                title: "TARP Oversight Panel Chair",
                opinion: "We need principal reduction—actual debt forgiveness for underwater homeowners. Banks got bailouts, families deserve them too. The modest approaches will fail. We need $100+ billion and legal authority to force banks to write down debt.",
                type: "progressive"
            },
            {
                name: "Larry Summers",
                title: "Director, National Economic Council",
                opinion: "Be aggressive but smart. A large homeowner program shows we care, helps the President politically, and might actually slow foreclosures enough to stabilize housing. I'd go big—$75 billion. The economics might not be perfect but the politics are necessary.",
                type: "pragmatic"
            },
            {
                name: "Sheila Bair",
                title: "FDIC Chair",
                opinion: "Any large-scale debt forgiveness program will hit bank capital hard. These institutions are still fragile. If we push too hard on writedowns, we could trigger bank failures. We should be cautious—maybe $30-40 billion, voluntary programs only.",
                type: "conservative"
            },
            {
                name: "Your Chief Economist",
                title: "Treasury Department",
                opinion: "The data shows most foreclosures are strategic or involve people who can't afford the house at any price. Direct bailouts are inefficient—high deadweight loss. Stabilizing banks restores credit, which helps housing faster. We could do a modest program to buy political time while the real solution—bank stability—works.",
                type: "pragmatic"
            }
        ],
        choices: [
            {
                id: "big_bailout",
                text: "<strong>Major Homeowner Bailout</strong><br/>Commit $75 billion to aggressive debt forgiveness and mortgage modifications. Push for legislation to allow bankruptcy judges to modify mortgages (\"cramdown\"). Make this the centerpiece of recovery.",
                impact: "Funds: -75B | Political: +20 | Public: +30 | Market: -15",
                effects: {
                    funds: -75,
                    politicalCapital: 20,
                    publicSupport: 30,
                    marketConfidence: -15
                },
                path: 'aggressive'
            },
            {
                id: "moderate_program",
                text: "<strong>Moderate HAMP Program</strong><br/>Create Home Affordable Modification Program with $50 billion. Offer incentives to banks and servicers to modify loans, but keep it voluntary. Set goal of 3-4 million modifications.",
                impact: "Funds: -50B | Political: +5 | Public: +10 | Market: -5",
                effects: {
                    funds: -50,
                    politicalCapital: 5,
                    publicSupport: 10,
                    marketConfidence: -5
                },
                path: 'moderate'
            },
            {
                id: "minimal_approach",
                text: "<strong>Minimal Program, Focus on Banks</strong><br/>Small symbolic program ($20-30B), but keep resources for bank stabilization. Your real strategy: healthy banks = restored credit = housing recovery. Accept political hit.",
                impact: "Funds: -25B | Political: -15 | Public: -10 | Market: +10",
                effects: {
                    funds: -25,
                    politicalCapital: -15,
                    publicSupport: -10,
                    marketConfidence: 10
                },
                path: 'conservative'
            }
        ]
    },
    {
        id: 1,
        title: "Six Months Later - Implementation Reality",
        content: `
            <div class="scene-text">
                <p>It's September 2009. Your program is underway, but implementation is proving difficult. Mortgage servicers are overwhelmed, banks are reluctant, and the bureaucracy is grinding.</p>
                <div class="scene-data">
                    <h4>Current Status</h4>
                    <ul id="status-report">
                        <!-- Will be populated by JavaScript based on previous choice -->
                    </ul>
                </div>
                <p>Neil Barofsky, the TARP Inspector General, is preparing a scathing report. Simultaneously, you're getting intelligence that several major banks are still undercapitalized.</p>
                <p>You have a critical decision: double down on housing or pivot resources to bank stress?</p>
            </div>
        `,
        advisors: [
            {
                name: "Neil Barofsky",
                title: "Special Inspector General, TARP",
                opinion: "Your program is failing. Servicers aren't processing applications, banks aren't cooperating, and you're not hitting your targets. You need to be tougher—threaten to pull TARP funds, mandate modifications, or admit this isn't working.",
                type: "progressive"
            },
            {
                name: "Ben Bernanke",
                title: "Federal Reserve Chairman",
                opinion: "Tim, the stress tests showed banks need more capital than expected. European sovereign debt is becoming a problem. We should conserve resources for potential bank recapitalization. Housing will follow once credit flows.",
                type: "conservative"
            },
            {
                name: "Gene Sperling",
                title: "Counselor to Treasury Secretary",
                opinion: "We're taking enormous political damage. The President is being accused of caring more about Wall Street. We need visible action on housing—expand the program, add more money, show we're trying everything.",
                type: "pragmatic"
            }
        ],
        choices: [] // Will be populated based on previous path
    },
    {
        id: 2,
        title: "Congressional Testimony - The Reckoning",
        content: `
            <div class="scene-text">
                <p>You're testifying before the House Financial Services Committee. The mood is hostile.</p>
                <p><strong>Rep. Maxine Waters:</strong> "Mr. Secretary, you spent $700 billion to bail out Wall Street, but my constituents are losing their homes. Why?"</p>
                <p><strong>Rep. Jeb Hensarling:</strong> "And Mr. Secretary, how do you justify using taxpayer money to reward people who made bad decisions on mortgages?"</p>
                <p>You're being attacked from both sides. Your answer will define your legacy on housing policy.</p>
                <div class="scene-data">
                    <h4>Committee Room Atmosphere</h4>
                    <p><em>Cameras are rolling. Your words will be replayed for years. This is your chance to defend your approach or pivot.</em></p>
                </div>
            </div>
        `,
        advisors: [
            {
                name: "Communications Director",
                title: "Treasury Department",
                opinion: "Be empathetic. Acknowledge the pain. Don't get wonky. Say you wish you could do more but you're constrained by resources and law. Show you care, even if you can't fix everything.",
                type: "pragmatic"
            },
            {
                name: "Your Inner Voice",
                title: "Your Core Belief",
                opinion: "Tell the truth: saving banks prevents depression, which would hurt homeowners far more. Housing can't recover with a collapsed financial system. You made the hard choice—the right choice. Stand by it.",
                type: "conservative"
            }
        ],
        choices: [] // Will be populated based on accumulated choices
    }
];

// Dynamic content generators
function generateScene1Choices(path, gameState) {
    if (path === 'aggressive') {
        return [
            {
                id: "double_down",
                text: "<strong>Double Down on Housing</strong><br/>Add another $25 billion. Fight for cramdown legislation. Make this work through sheer force of will and resources.",
                impact: "Funds: -25B | Political: +10 | Public: +15 | Market: -20",
                effects: {
                    funds: -25,
                    politicalCapital: 10,
                    publicSupport: 15,
                    marketConfidence: -20
                }
            },
            {
                id: "tough_enforcement",
                text: "<strong>Mandate Bank Compliance</strong><br/>Threaten to withhold TARP repayments unless banks hit modification targets. Be ruthless.",
                impact: "Funds: 0 | Political: +5 | Public: +20 | Market: -30",
                effects: {
                    funds: 0,
                    politicalCapital: 5,
                    publicSupport: 20,
                    marketConfidence: -30
                }
            },
            {
                id: "accept_limits",
                text: "<strong>Accept Reality</strong><br/>The program isn't hitting targets, but it's slowing foreclosures. That's the real goal—buy time. Defend it as success.",
                impact: "Funds: 0 | Political: -10 | Public: -15 | Market: +5",
                effects: {
                    funds: 0,
                    politicalCapital: -10,
                    publicSupport: -15,
                    marketConfidence: 5
                }
            }
        ];
    } else if (path === 'moderate') {
        return [
            {
                id: "expand_hamp",
                text: "<strong>Expand and Fix HAMP</strong><br/>Add $15 billion, streamline bureaucracy, create second-lien modification program. Show you're responsive to criticism.",
                impact: "Funds: -15B | Political: +5 | Public: +10 | Market: -5",
                effects: {
                    funds: -15,
                    politicalCapital: 5,
                    publicSupport: 10,
                    marketConfidence: -5
                }
            },
            {
                id: "stay_course",
                text: "<strong>Stay the Course</strong><br/>HAMP is working as intended—slowing foreclosures, not preventing all of them. Defend the strategy.",
                impact: "Funds: 0 | Political: -5 | Public: -5 | Market: +5",
                effects: {
                    funds: 0,
                    politicalCapital: -5,
                    publicSupport: -5,
                    marketConfidence: 5
                }
            },
            {
                id: "pivot_to_banks",
                text: "<strong>Quietly Pivot Resources to Banks</strong><br/>Keep HAMP running but save remaining funds for potential bank crisis. Housing follows bank stability.",
                impact: "Funds: 0 | Political: -10 | Public: -10 | Market: +15",
                effects: {
                    funds: 0,
                    politicalCapital: -10,
                    publicSupport: -10,
                    marketConfidence: 15
                }
            }
        ];
    } else { // conservative
        return [
            {
                id: "forced_expansion",
                text: "<strong>Forced Political Expansion</strong><br/>Political pressure is too much. Add $30B to housing despite your instincts. Sometimes politics wins.",
                impact: "Funds: -30B | Political: +10 | Public: +15 | Market: -10",
                effects: {
                    funds: -30,
                    politicalCapital: 10,
                    publicSupport: 15,
                    marketConfidence: -10
                }
            },
            {
                id: "defend_strategy",
                text: "<strong>Defend Your Strategy</strong><br/>Your approach is working—banks are lending again, housing is stabilizing. Hold firm.",
                impact: "Funds: 0 | Political: -10 | Public: -15 | Market: +10",
                effects: {
                    funds: 0,
                    politicalCapital: -10,
                    publicSupport: -15,
                    marketConfidence: 10
                }
            }
        ];
    }
}

function generateScene2Choices(gameState, choices) {
    const path = gameState.path;
    const hasFunds = gameState.funds > 20;
    const publicPressure = gameState.publicSupport < 40;
    
    let testimonies = [
        {
            id: "empathetic",
            text: "<strong>Empathetic Defense</strong><br/>\"I understand the frustration. We're doing everything we can within our authority. I wish we could save every family, but we're preventing a worse catastrophe.\"",
            impact: "Political: +10 | Public: +10 | Market: 0",
            effects: {
                funds: 0,
                politicalCapital: 10,
                publicSupport: 10,
                marketConfidence: 0
            }
        },
        {
            id: "technocratic",
            text: "<strong>Technocratic Truth</strong><br/>\"Direct homeowner bailouts are inefficient. Stabilizing the financial system was the fastest way to help families. The data supports our approach.\"",
            impact: "Political: -15 | Public: -20 | Market: +15",
            effects: {
                funds: 0,
                politicalCapital: -15,
                publicSupport: -20,
                marketConfidence: 15
            }
        },
        {
            id: "defiant",
            text: "<strong>Defiant Stand</strong><br/>\"We prevented a Second Great Depression. History will vindicate these decisions. I stand by every choice.\"",
            impact: "Political: -20 | Public: -15 | Market: +20",
            effects: {
                funds: 0,
                politicalCapital: -20,
                publicSupport: -15,
                marketConfidence: 20
            }
        }
    ];
    
    return testimonies;
}

// Update Resources Display
function updateResources() {
    document.getElementById('funds-value').textContent = `$${gameState.funds}B`;
    document.getElementById('political-meter').style.width = `${Math.max(0, Math.min(100, gameState.politicalCapital))}%`;
    document.getElementById('confidence-meter').style.width = `${Math.max(0, Math.min(100, gameState.marketConfidence))}%`;
    document.getElementById('public-meter').style.width = `${Math.max(0, Math.min(100, gameState.publicSupport))}%`;
}

// Render Scene
function renderScene(sceneId) {
    const scene = scenes[sceneId];
    document.getElementById('scene-title').textContent = scene.title;
    document.getElementById('scene-content').innerHTML = scene.content;
    
    // Render advisors
    const advisorsHtml = scene.advisors.map(advisor => `
        <div class="advisor ${advisor.type}">
            <div class="advisor-name">${advisor.name}</div>
            <div class="advisor-title">${advisor.title}</div>
            <div class="advisor-opinion">"${advisor.opinion}"</div>
        </div>
    `).join('');
    document.getElementById('advisors').innerHTML = advisorsHtml;
    
    // Render choices
    let choices = scene.choices;
    
    // Dynamic choice generation for scene 1
    if (sceneId === 1) {
        const previousChoice = gameState.choices[0];
        const path = gameState.path;
        choices = generateScene1Choices(path, gameState);
        
        // Update status report
        let statusHtml = '';
        if (path === 'aggressive') {
            statusHtml = `
                <li><strong>Program Size:</strong> $75 billion committed</li>
                <li><strong>Modifications Started:</strong> 1.2 million (target: 4 million)</li>
                <li><strong>Political Reaction:</strong> Still criticism for "not enough"</li>
                <li><strong>Bank Resistance:</strong> High - many banks dragging feet on writedowns</li>
                <li><strong>Market Concern:</strong> Worries about bank capital adequacy</li>
            `;
        } else if (path === 'moderate') {
            statusHtml = `
                <li><strong>Program Size:</strong> $50 billion committed</li>
                <li><strong>Modifications Started:</strong> 800,000 (target: 3 million)</li>
                <li><strong>Political Reaction:</strong> Criticism as "too modest"</li>
                <li><strong>Implementation:</strong> Slower than hoped but progressing</li>
                <li><strong>Bank Cooperation:</strong> Mixed</li>
            `;
        } else {
            statusHtml = `
                <li><strong>Program Size:</strong> $25 billion committed</li>
                <li><strong>Modifications Started:</strong> 300,000</li>
                <li><strong>Political Reaction:</strong> Intense criticism, anger</li>
                <li><strong>Bank Health:</strong> Improving steadily</li>
                <li><strong>Market Response:</strong> Positive - appreciates fiscal discipline</li>
            `;
        }
        setTimeout(() => {
            const statusElement = document.getElementById('status-report');
            if (statusElement) {
                statusElement.innerHTML = statusHtml;
            }
        }, 100);
    }
    
    // Dynamic choice generation for scene 2
    if (sceneId === 2) {
        choices = generateScene2Choices(gameState, gameState.choices);
    }
    
    const choicesHtml = choices.map(choice => `
        <button class="choice-btn" data-choice-id="${choice.id}">
            ${choice.text}
            <div class="choice-impact">${choice.impact}</div>
        </button>
    `).join('');
    document.getElementById('choices').innerHTML = choicesHtml;
    
    // Add choice event listeners
    document.querySelectorAll('.choice-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const choiceId = btn.getAttribute('data-choice-id');
            const choice = choices.find(c => c.id === choiceId);
            handleChoice(choice);
        });
    });
    
    updateResources();
}

// Handle Choice
function handleChoice(choice) {
    // Apply effects
    gameState.funds += choice.effects.funds || 0;
    gameState.politicalCapital += choice.effects.politicalCapital || 0;
    gameState.marketConfidence += choice.effects.marketConfidence || 0;
    gameState.publicSupport += choice.effects.publicSupport || 0;
    
    // Store choice
    gameState.choices.push(choice);
    
    // Set path on first choice
    if (gameState.currentScene === 0) {
        gameState.path = choice.path || 'moderate';
    }
    
    // Move to next scene
    gameState.currentScene++;
    
    if (gameState.currentScene < scenes.length) {
        renderScene(gameState.currentScene);
    } else {
        showResults();
    }
}

// Calculate and Show Results
function showResults() {
    const finalScore = {
        economic: calculateEconomicScore(),
        political: calculatePoliticalScore(),
        moral: calculateMoralScore()
    };
    
    const outcome = determineOutcome(finalScore);
    
    let resultsHtml = `
        <div class="outcome-summary">
            <h3 class="outcome-title">${outcome.title}</h3>
            <p>${outcome.description}</p>
            
            <div class="outcome-metrics">
                <div class="metric">
                    <span class="metric-label">Economic Stability</span>
                    <span class="metric-value ${finalScore.economic > 70 ? 'good' : finalScore.economic > 40 ? 'neutral' : 'bad'}">${finalScore.economic}/100</span>
                </div>
                <div class="metric">
                    <span class="metric-label">Political Survival</span>
                    <span class="metric-value ${finalScore.political > 60 ? 'good' : finalScore.political > 30 ? 'neutral' : 'bad'}">${finalScore.political}/100</span>
                </div>
                <div class="metric">
                    <span class="metric-label">Public Trust</span>
                    <span class="metric-value ${finalScore.moral > 60 ? 'good' : finalScore.moral > 30 ? 'neutral' : 'bad'}">${finalScore.moral}/100</span>
                </div>
                <div class="metric">
                    <span class="metric-label">Remaining Funds</span>
                    <span class="metric-value ${gameState.funds > 30 ? 'good' : gameState.funds > 0 ? 'neutral' : 'bad'}">$${gameState.funds}B</span>
                </div>
            </div>
        </div>
        
        <div class="consequences">
            <h3>Consequences of Your Choices</h3>
            ${outcome.consequences.map(c => `
                <div class="consequence ${c.type}">
                    <h4>${c.title}</h4>
                    <p>${c.text}</p>
                </div>
            `).join('')}
        </div>
        
        <div class="reflection">
            <h3>Historical Reflection</h3>
            <p>${outcome.reflection}</p>
        </div>
    `;
    
    document.getElementById('results-title').textContent = outcome.title;
    document.getElementById('results-content').innerHTML = resultsHtml;
    
    switchScreen('results-screen');
}

function calculateEconomicScore() {
    let score = 50; // Base score
    
    // Market confidence heavily weighted
    score += (gameState.marketConfidence - 60) * 0.5;
    
    // Funds remaining is good (reserves for future crisis)
    score += gameState.funds * 0.3;
    
    // Extreme public anger can hurt economy (protests, instability)
    if (gameState.publicSupport < 20) {
        score -= 10;
    }
    
    return Math.max(0, Math.min(100, Math.round(score)));
}

function calculatePoliticalScore() {
    let score = gameState.politicalCapital;
    
    // Public support matters politically
    score += (gameState.publicSupport - 30) * 0.3;
    
    return Math.max(0, Math.min(100, Math.round(score)));
}

function calculateMoralScore() {
    // Based on how much you tried to help homeowners
    let score = gameState.publicSupport;
    
    // First choice matters most
    const firstChoice = gameState.choices[0];
    if (firstChoice.id === 'big_bailout') {
        score += 20;
    } else if (firstChoice.id === 'minimal_approach') {
        score -= 10;
    }
    
    return Math.max(0, Math.min(100, Math.round(score)));
}

function determineOutcome(scores) {
    const avgScore = (scores.economic + scores.political + scores.moral) / 3;
    
    // Geithner-like path (high economic, low political/moral)
    if (scores.economic > 70 && scores.moral < 50) {
        return {
            title: "The Geithner Path",
            description: "You chose economic stability over popularity. Like the real Timothy Geithner, you made technically sound but politically toxic choices.",
            consequences: [
                {
                    type: "positive",
                    title: "Economic Outcome: Success",
                    text: "The financial system stabilized. Banks recovered, credit flows resumed, and housing eventually recovered. No second crisis emerged. GDP growth returned by 2010."
                },
                {
                    type: "negative",
                    title: "Political Outcome: Embattled",
                    text: "You're vilified by both progressives (for not helping homeowners enough) and conservatives (for bailouts). Congressional oversight is relentless. Your confirmation hearings are contentious."
                },
                {
                    type: "negative",
                    title: "Public Perception: Wall Street's Man",
                    text: "The public sees you as someone who protected banks over families. Your legacy is contested. Some call you the person who saved the economy; others call you Wall Street's servant."
                }
            ],
            reflection: "You followed Geithner's actual playbook: overwhelming force on financial stability, modest efforts on housing, willingness to absorb criticism. History may vindicate you, but you'll never be popular. The question: Was preventing a depression worth the political cost and moral compromise?"
        };
    }
    
    // Populist path (high moral, risky economic)
    else if (scores.moral > 70 && scores.economic < 60) {
        return {
            title: "The Populist Choice",
            description: "You prioritized helping homeowners and political accountability over technocratic concerns about bank stability.",
            consequences: [
                {
                    type: "positive",
                    title: "Public Perception: Champion of Main Street",
                    text: "You're seen as someone who fought for ordinary Americans. Progressive groups praise you. Your public approval is high."
                },
                {
                    type: "neutral",
                    title: "Economic Outcome: Uncertain",
                    text: "Your aggressive homeowner programs helped millions avoid foreclosure. However, forcing banks to write down debt strained their capital. Some smaller institutions failed. Market volatility increased. The recovery may take longer."
                },
                {
                    type: "negative",
                    title: "Market Reaction: Concerned",
                    text: "Financial markets are nervous about policy unpredictability and bank stress. Credit remains tight. Business investment is cautious. Europe's crisis creates additional vulnerability."
                }
            ],
            reflection: "You took the opposite path from Geithner, prioritizing moral urgency and political support over technocratic efficiency. You helped more families directly, but the economic costs may be higher. Sometimes the 'right' thing and the 'effective' thing diverge. Which matters more?"
        };
    }
    
    // Balanced path
    else if (avgScore > 60) {
        return {
            title: "The Pragmatic Balance",
            description: "You threaded the needle between economic necessity and political reality, making compromises that kept both markets and the public reasonably satisfied.",
            consequences: [
                {
                    type: "positive",
                    title: "Economic Outcome: Stable Recovery",
                    text: "The financial system remained stable while housing programs helped millions. Your balanced approach prevented both bank failures and complete political collapse."
                },
                {
                    type: "positive",
                    title: "Political Outcome: Survived",
                    text: "You took criticism from both sides but maintained enough support to continue. No one loved your choices, but enough people accepted them."
                },
                {
                    type: "neutral",
                    title: "Legacy: Mixed",
                    text: "You're neither hero nor villain. Some economists praise your pragmatism; activists wish you'd done more. But you kept the ship afloat."
                }
            ],
            reflection: "You found a middle path that Geithner himself considered but largely rejected. Your approach may have been more politically sustainable, though possibly less economically optimal. The art of policymaking is finding acceptable compromises in impossible situations."
        };
    }
    
    // Failed path
    else {
        return {
            title: "The Worst of Both Worlds",
            description: "Your choices satisfied neither economic necessity nor political demands. You fell between competing objectives.",
            consequences: [
                {
                    type: "negative",
                    title: "Economic Outcome: Prolonged Crisis",
                    text: "Indecisive policy and resource depletion left you unable to respond to new shocks. The recovery stalled. Unemployment remained elevated."
                },
                {
                    type: "negative",
                    title: "Political Outcome: Discredited",
                    text: "You lost support from all sides. Markets don't trust your commitment to stability. The public doesn't believe you care. Congress is calling for your resignation."
                },
                {
                    type: "negative",
                    title: "Legacy: Cautionary Tale",
                    text: "Future policy makers study your tenure as an example of how crisis management can fail when decision-makers lack clear priorities."
                }
            ],
            reflection: "Crisis management requires conviction. Trying to please everyone often means helping no one. Clear priorities—even unpopular ones—are better than muddled compromise. Geithner knew this; he chose economic stability and accepted the political cost."
        };
    }
}

// Screen Navigation
function switchScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

// Initialize Game
document.getElementById('start-btn').addEventListener('click', () => {
    switchScreen('game-screen');
    renderScene(0);
});

document.getElementById('replay-btn').addEventListener('click', () => {
    // Reset game state
    gameState = {
        funds: 75,
        politicalCapital: 50,
        marketConfidence: 60,
        publicSupport: 30,
        currentScene: 0,
        choices: [],
        path: ''
    };
    switchScreen('intro-screen');
});

document.getElementById('learn-more-btn').addEventListener('click', () => {
    switchScreen('history-screen');
});

document.getElementById('back-to-results-btn').addEventListener('click', () => {
    switchScreen('results-screen');
});

