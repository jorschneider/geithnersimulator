// Game State
let gameState = {
    funds: 75, // Billion dollars
    politicalCapital: 50, // 0-100
    marketConfidence: 60, // 0-100
    publicSupport: 30, // 0-100
    currentScene: 0,
    choices: [],
    path: '', // Track player's overall strategy
    relationships: {
        warren: 50,
        summers: 60,
        bair: 55,
        bernanke: 70
    }
};

// Scene Data with REAL QUOTES from Geithner's "Stress Test"
const scenes = [
    {
        id: 0,
        title: "The Oval Office - First Briefing",
        content: `
            <div style="text-align: center; margin-bottom: 25px;">
                <img src="https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=900&h=400&fit=crop&q=80" 
                     alt="White House Oval Office" 
                     style="width: 100%; max-width: 700px; height: 300px; object-fit: cover; border-radius: 12px; box-shadow: 0 6px 25px rgba(0,0,0,0.2);">
            </div>
            <div class="scene-text">
                <p>You're sitting in the Roosevelt Room with President Obama, Rahm Emanuel, and Larry Summers. The President looks grim.</p>
                <p><strong>President Obama:</strong> "Tim, we're getting killed on this housing thing. We saved Wall Street, but people are losing their homes. What's your plan?"</p>
                <p><strong>Rahm Emanuel:</strong> "The base is furious. Elizabeth Warren is going on every talk show. We need something big."</p>
                <p>You think back to what you wrote in your memoir:</p>
                <div class="geithner-quote">
                    <em>"There were three million foreclosure filings in 2008, and, so far, federal efforts to ease the crisis had been limited in ambition and impact... the futures markets suggested real estate prices still had a long way to sink, which meant a lot more suffering ahead."</em>
                </div>
                <p>Your housing team has prepared preliminary analysis. Eight million homeowners are at risk of foreclosure. But resources are limited, and every dollar spent on housing is a dollar not available for bank stabilization.</p>
            </div>
            <div class="scene-data">
                <h4>The Brutal Reality</h4>
                <ul>
                    <li><strong>At-Risk Homeowners:</strong> ~8 million facing foreclosure</li>
                    <li><strong>Remaining TARP Authority:</strong> ~$75 billion available</li>
                    <li><strong>Your Private Belief:</strong> Stabilizing banks is the fastest way to help housing</li>
                    <li><strong>Political Reality:</strong> The public demands you help homeowners directly</li>
                    <li><strong>Economic Complexity:</strong> Hard to distinguish deserving homeowners from speculators</li>
                </ul>
                <div class="geithner-quote">
                    <em>"We looked carefully at all the grand plans floating around for universal mortgage refinancing or widespread principal reductions, but even if there had been some way to get them through Congress, we didn't think any of them would be a fair or economically effective use of taxpayer resources."</em>
                </div>
            </div>
        `,
        advisors: [
            {
                name: "Elizabeth Warren",
                title: "TARP Oversight Panel Chair",
                opinion: "Principal reduction—actual debt forgiveness. That's what we need. Banks got bailouts through TARP, families deserve them too. Your modest approaches will fail. We need real debt writedowns, forced if necessary. History shows debt crises don't end until debt is reduced.",
                type: "progressive",
                relationship: "warren"
            },
            {
                name: "Larry Summers",
                title: "Director, National Economic Council",
                opinion: "Be aggressive but politically smart. A large homeowner program shows we care, helps the President, and might actually work. The economics might not be perfect but the politics are necessary. We can't afford to look like we only care about banks. I'd commit $50-75 billion.",
                type: "pragmatic",
                relationship: "summers"
            },
            {
                name: "Sheila Bair",
                title: "FDIC Chair",
                opinion: "Any large-scale debt forgiveness program will crush bank capital. These institutions are still fragile—we're not out of the woods. If we push too hard on writedowns, we could trigger bank failures and need another TARP. We should be cautious—voluntary programs only, $30-40 billion max.",
                type: "conservative",
                relationship: "bair"
            },
            {
                name: "Your Inner Voice",
                title: "Your Economic Instinct",
                opinion: "Most foreclosures involve people who can't afford the house at any price, or strategic defaults. Direct bailouts have high deadweight loss. The data is clear: stabilizing banks restores credit, which helps housing faster than direct subsidies. But saying this publicly will destroy you politically.",
                type: "pragmatic",
                relationship: null
            }
        ],
        choices: [
            {
                id: "big_bailout",
                text: "<strong>Major Homeowner Bailout ($75B)</strong><br/>Commit everything to aggressive debt forgiveness and mortgage modifications. Push for legislation allowing bankruptcy judges to modify mortgages ('cramdown'). Make homeowner relief the centerpiece. Risk leaving nothing for bank emergencies.",
                impact: "Funds: -75B | Political: +25 | Public: +35 | Market: -20 | Warren: +30 | Bair: -20",
                effects: {
                    funds: -75,
                    politicalCapital: 25,
                    publicSupport: 35,
                    marketConfidence: -20,
                    relationships: { warren: 30, bair: -20 }
                },
                path: 'aggressive'
            },
            {
                id: "moderate_program",
                text: "<strong>Moderate HAMP Program ($50B)</strong><br/>Create Home Affordable Modification Program. Offer incentives to banks and servicers to modify loans—but keep it voluntary. Target helping 3-4 million homeowners. Balance homeowner aid with fiscal prudence.",
                impact: "Funds: -50B | Political: +10 | Public: +15 | Market: -8 | Warren: +10 | Summers: +15",
                effects: {
                    funds: -50,
                    politicalCapital: 10,
                    publicSupport: 15,
                    marketConfidence: -8,
                    relationships: { warren: 10, summers: 15 }
                },
                path: 'moderate'
            },
            {
                id: "minimal_approach",
                text: "<strong>Minimal Program, Focus on Banks ($25B)</strong><br/>Small symbolic housing program. Your real strategy: healthy banks = restored credit = housing recovery. This is economically right but politically toxic. You'll be vilified, but the economy will recover faster.",
                impact: "Funds: -25B | Political: -20 | Public: -15 | Market: +15 | Warren: -30 | Bernanke: +15",
                effects: {
                    funds: -25,
                    politicalCapital: -20,
                    publicSupport: -15,
                    marketConfidence: 15,
                    relationships: { warren: -30, bernanke: 15 }
                },
                path: 'conservative'
            }
        ]
    },
    {
        id: 1,
        title: "Six Months Later - Rick Santelli's Rant",
        content: `
            <div class="scene-text">
                <p>It's September 2009. You're watching CNBC when Rick Santelli begins his now-famous rant from the Chicago Mercantile Exchange floor.</p>
                <p><strong>Rick Santelli:</strong> "How about we all start paying for our neighbor's mortgage who has an extra bathroom and can't pay their bills? This is America! ...We're thinking of having a Chicago Tea Party!"</p>
                <p>Traders behind him cheer. The clip goes viral. You know this moment will define a movement.</p>
                <div class="geithner-quote">
                    <em>"The President's announcement, and the perception that we were bailing out deadbeat homeowners, inspired the CNBC commentator Rick Santelli's infamous rant that day calling for a new Tea Party, galvanizing an antigovernment movement on the right that would scramble the politics of the Obama years."</em>
                </div>
                <p>Meanwhile, your program is struggling with implementation. Mortgage servicers are overwhelmed. Banks are reluctant. The bureaucracy is grinding.</p>
                <div id="implementation-status" class="scene-data">
                    <!-- Will be populated by JavaScript -->
                </div>
                <p>Neil Barofsky calls your office. He's preparing a scathing report. Elizabeth Warren is scheduling more hearings. But you also have intelligence that several European banks are deteriorating—U.S. bank exposure could trigger another crisis.</p>
                <div class="geithner-quote">
                    <em>"At the same time, the left would view our efforts to address the foreclosure crisis as woefully inadequate, and as the most damning evidence that we cared more about Wall Street than Main Street."</em>
                </div>
            </div>
        `,
        advisors: [
            {
                name: "Neil Barofsky",
                title: "Special Inspector General, TARP",
                opinion: "Your program is failing. Servicers aren't processing applications fast enough, banks are dragging their feet, and you're nowhere near your targets. You need to either get much tougher—threaten to pull TARP funding, mandate compliance—or admit this isn't working and try something else.",
                type: "progressive",
                relationship: null
            },
            {
                name: "Ben Bernanke",
                title: "Federal Reserve Chairman",
                opinion: "Tim, I'm worried about European sovereign debt. Greece, Ireland, Portugal—they're all showing stress. If this spreads, our banks have significant exposure. We should conserve resources for potential bank recapitalization. Housing will follow once credit flows are restored.",
                type: "conservative",
                relationship: "bernanke"
            },
            {
                name: "Gene Sperling",
                title: "Counselor to Treasury Secretary",
                opinion: "The political damage is enormous. The Tea Party is using your housing program to attack everything we're trying to do. We're losing the narrative. We need visible action—expand the program, add more money, show we're throwing everything at this problem, or the President pays the price.",
                type: "pragmatic",
                relationship: null
            },
            {
                name: "Your Housing Team",
                title: "Michael Barr, Phyllis Caldwell, Seth Wheeler",
                opinion: "The program is actually working as designed. We're not preventing all foreclosures—that was never possible. But we're slowing them, 'foaming the runway.' We're buying time for the broader recovery. The criticism stings, but we're helping hundreds of thousands of families.",
                type: "pragmatic",
                relationship: null
            }
        ],
        choices: [] // Will be populated based on previous path
    },
    {
        id: 2,
        title: "Congressional Testimony - The Reckoning",
        content: `
            <div class="scene-text">
                <p>You're testifying before the House Financial Services Committee. The room is hostile. Cameras are rolling. Every word will be replayed and dissected.</p>
                <p><strong>Rep. Maxine Waters:</strong> "Mr. Secretary, you spent $700 billion to bail out Wall Street, but my constituents are losing their homes every single day. Why should they believe you care about them at all?"</p>
                <p><strong>Rep. Jeb Hensarling:</strong> "And Mr. Secretary, how do you justify using taxpayer money to reward people who made irresponsible decisions? Where's the accountability?"</p>
                <p>You're being attacked from both sides. This is your chance to defend your choices—or pivot. But you know from your memoir:</p>
                <div class="geithner-quote">
                    <em>"We were never going to be able to save everyone who deserved to be saved. Our job was to prevent mass unemployment and a prolonged depression."</em>
                </div>
                <p>The statistics flash through your mind:</p>
                <div class="scene-data">
                    <h4>Current Economic Status</h4>
                    <ul id="current-stats">
                        <!-- Will be populated by JavaScript -->
                    </ul>
                </div>
                <p>Your answer will define your legacy. The question is: do you defend the technocratic truth, or do you give them the empathy they want to hear?</p>
                <div class="geithner-quote">
                    <em>"Trying to figure out which ones to help was a thorny policy problem... We knew that a few outrageous stories of aid to reckless speculators and scam artists could cripple support for our entire housing program."</em>
                </div>
            </div>
        `,
        advisors: [
            {
                name: "Communications Director",
                title: "Treasury Department",
                opinion: "Be human. Show empathy. Acknowledge the pain and frustration. Don't get into economic theory—nobody wants to hear about deadweight loss and capital ratios. Say you wish you could do more but you're constrained by resources and law. Make them believe you care, even if you can't fix everything.",
                type: "pragmatic",
                relationship: null
            },
            {
                name: "Your Core Conviction",
                title: "What You Actually Believe",
                opinion: "Tell the truth: you prevented a Second Great Depression. Saving the financial system wasn't about protecting bankers—it was about protecting everyone's jobs, savings, and futures. Housing couldn't recover with a collapsed banking system. You made the hard choice. The right choice. Stand by it.",
                type: "conservative",
                relationship: null
            },
            {
                name: "Larry Summers",
                title: "NEC Director",
                opinion: "Thread the needle. Acknowledge limits, express empathy, but defend the strategy. Say the programs are helping millions even if they can't help everyone. Don't apologize for preventing a depression. But don't be arrogant either. Congress holds the purse strings for everything else we want to do.",
                type: "pragmatic",
                relationship: "summers"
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
                text: "<strong>Double Down on Housing</strong><br/>Add another $25 billion. Fight for cramdown legislation in Congress. Threaten banks with regulatory action if they don't cooperate. Make this work through sheer force of will and resources. Risk everything on Main Street over Wall Street.",
                impact: "Funds: -25B | Political: +15 | Public: +20 | Market: -25 | Warren: +20 | Bair: -25",
                effects: {
                    funds: -25,
                    politicalCapital: 15,
                    publicSupport: 20,
                    marketConfidence: -25,
                    relationships: { warren: 20, bair: -25 }
                }
            },
            {
                id: "tough_enforcement",
                text: "<strong>Mandate Bank Compliance</strong><br/>Threaten to withhold TARP repayments unless banks hit modification targets. Use every regulatory tool available. Be ruthless. Geithner never did this—maybe he should have.",
                impact: "Funds: 0 | Political: +10 | Public: +25 | Market: -35 | Warren: +25 | Bair: -30",
                effects: {
                    funds: 0,
                    politicalCapital: 10,
                    publicSupport: 25,
                    marketConfidence: -35,
                    relationships: { warren: 25, bair: -30 }
                }
            },
            {
                id: "accept_limits",
                text: "<strong>Accept Reality, Defend 'Foaming the Runway'</strong><br/>The program isn't hitting original targets, but it's slowing foreclosures. That buys time for recovery. It's working as intended—just not as advertised. Defend it.",
                impact: "Funds: 0 | Political: -5 | Public: -10 | Market: +10 | Summers: +15",
                effects: {
                    funds: 0,
                    politicalCapital: -5,
                    publicSupport: -10,
                    marketConfidence: 10,
                    relationships: { summers: 15 }
                }
            }
        ];
    } else if (path === 'moderate') {
        return [
            {
                id: "expand_hamp",
                text: "<strong>Expand and Fix HAMP</strong><br/>Add $15 billion, streamline bureaucracy, create second-lien modification program, principal reduction pilot. Show you're responsive to criticism and willing to adapt.",
                impact: "Funds: -15B | Political: +8 | Public: +12 | Market: -8 | Warren: +15 | Summers: +10",
                effects: {
                    funds: -15,
                    politicalCapital: 8,
                    publicSupport: 12,
                    marketConfidence: -8,
                    relationships: { warren: 15, summers: 10 }
                }
            },
            {
                id: "stay_course",
                text: "<strong>Stay the Course, Defend the Strategy</strong><br/>HAMP is working as intended—slowing foreclosures without creating massive moral hazard. You can't save everyone. That's the hard truth. Own it.",
                impact: "Funds: 0 | Political: -8 | Public: -8 | Market: +8 | Bernanke: +10",
                effects: {
                    funds: 0,
                    politicalCapital: -8,
                    publicSupport: -8,
                    marketConfidence: 8,
                    relationships: { bernanke: 10 }
                }
            },
            {
                id: "pivot_to_banks",
                text: "<strong>Quietly Pivot Resources to Banks</strong><br/>Keep HAMP running but save remaining funds for potential bank crisis. Housing follows bank stability—that's the economic reality. Accept the political cost.",
                impact: "Funds: 0 | Political: -15 | Public: -12 | Market: +18 | Warren: -20 | Bernanke: +15",
                effects: {
                    funds: 0,
                    politicalCapital: -15,
                    publicSupport: -12,
                    marketConfidence: 18,
                    relationships: { warren: -20, bernanke: 15 }
                }
            }
        ];
    } else { // conservative
        return [
            {
                id: "forced_expansion",
                text: "<strong>Forced Political Expansion</strong><br/>The Tea Party backlash is too intense. Add $30B to housing despite your economic instincts. Sometimes politics wins, even when economics says otherwise. Live to fight another day.",
                impact: "Funds: -30B | Political: +15 | Public: +18 | Market: -12 | Warren: +15",
                effects: {
                    funds: -30,
                    politicalCapital: 15,
                    publicSupport: 18,
                    marketConfidence: -12,
                    relationships: { warren: 15 }
                }
            },
            {
                id: "defend_strategy",
                text: "<strong>Defend Your Strategy Unwaveringly</strong><br/>Your approach is working—banks are lending again, housing is stabilizing, the economy is recovering. The criticism is unfair. Hold firm. History will vindicate you.",
                impact: "Funds: 0 | Political: -15 | Public: -20 | Market: +15 | Bernanke: +20",
                effects: {
                    funds: 0,
                    politicalCapital: -15,
                    publicSupport: -20,
                    marketConfidence: 15,
                    relationships: { bernanke: 20 }
                }
            }
        ];
    }
}

function generateScene2Choices(gameState, choices) {
    const hasFunds = gameState.funds > 20;
    const publicAngry = gameState.publicSupport < 35;
    const marketNervous = gameState.marketConfidence < 50;
    
    let testimonies = [
        {
            id: "empathetic",
            text: "<strong>Empathetic Defense</strong><br/>\"I understand the frustration. We're doing everything we can within our authority and resources. I wish we could save every family, but we're preventing something much worse—another Great Depression. The programs are helping millions, even if not everyone.\"",
            impact: "Political: +12 | Public: +15 | Market: 0 | Warren: +10",
            effects: {
                funds: 0,
                politicalCapital: 12,
                publicSupport: 15,
                marketConfidence: 0,
                relationships: { warren: 10 }
            }
        },
        {
            id: "technocratic",
            text: "<strong>Technocratic Truth (Geithner's Actual Approach)</strong><br/>\"Direct homeowner bailouts are economically inefficient and create perverse incentives. Stabilizing the financial system was the fastest, most effective way to help families. The data supports our approach. I understand it's unpopular, but it's right.\"",
            impact: "Political: -18 | Public: -25 | Market: +20 | Warren: -20 | Bernanke: +15",
            effects: {
                funds: 0,
                politicalCapital: -18,
                publicSupport: -25,
                marketConfidence: 20,
                relationships: { warren: -20, bernanke: 15 }
            }
        },
        {
            id: "defiant",
            text: "<strong>Defiant Stand</strong><br/>\"We prevented a Second Great Depression. We saved the economy. Millions of people still have jobs because of what we did. History will vindicate these decisions. I stand by every choice I made.\"",
            impact: "Political: -22 | Public: -20 | Market: +25 | Warren: -25 | Bernanke: +20",
            effects: {
                funds: 0,
                politicalCapital: -22,
                publicSupport: -20,
                marketConfidence: 25,
                relationships: { warren: -25, bernanke: 20 }
            }
        },
        {
            id: "apologetic",
            text: "<strong>Acknowledge Failures</strong><br/>\"We didn't do enough. I see that now. The programs fell short of our promises. Families are still suffering. If I could go back, I'd push harder for more aggressive homeowner relief. I'm sorry we couldn't do more.\"",
            impact: "Political: +15 | Public: +20 | Market: -15 | Warren: +20",
            effects: {
                funds: 0,
                politicalCapital: 15,
                publicSupport: 20,
                marketConfidence: -15,
                relationships: { warren: 20 }
            }
        }
    ];
    
    return testimonies;
}

// Update Resources Display with animation
function updateResources() {
    document.getElementById('funds-value').textContent = `$${gameState.funds}B`;
    
    const meters = [
        { id: 'political-meter', value: gameState.politicalCapital },
        { id: 'confidence-meter', value: gameState.marketConfidence },
        { id: 'public-meter', value: gameState.publicSupport }
    ];
    
    meters.forEach(meter => {
        const element = document.getElementById(meter.id);
        const clampedValue = Math.max(0, Math.min(100, meter.value));
        element.classList.add('changing');
        element.style.width = `${clampedValue}%`;
        setTimeout(() => element.classList.remove('changing'), 800);
    });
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
        
        // Update implementation status
        let statusHtml = '';
        if (path === 'aggressive') {
            statusHtml = `
                <h4>Implementation Status (Your Aggressive Approach)</h4>
                <ul>
                    <li><strong>Program Size:</strong> $${75 - gameState.funds} billion committed</li>
                    <li><strong>Modifications Started:</strong> 1.2 million (goal: 4 million)</li>
                    <li><strong>Success Rate:</strong> 42% of modifications succeeding</li>
                    <li><strong>Political Reaction:</strong> Still criticized—"Why not more?"</li>
                    <li><strong>Bank Resistance:</strong> High—writedowns hurting capital ratios</li>
                    <li><strong>Market Concern:</strong> European crisis looming, U.S. banks exposed</li>
                    <li><strong>Tea Party:</strong> Using your program to attack entire agenda</li>
                </ul>
            `;
        } else if (path === 'moderate') {
            statusHtml = `
                <h4>Implementation Status (Your Moderate Approach)</h4>
                <ul>
                    <li><strong>Program Size:</strong> $${75 - gameState.funds} billion committed</li>
                    <li><strong>Modifications Started:</strong> 850,000 (goal: 3-4 million)</li>
                    <li><strong>Success Rate:</strong> 48% of modifications succeeding</li>
                    <li><strong>Political Reaction:</strong> Criticized as "too modest" by left</li>
                    <li><strong>Implementation:</strong> Slower than hoped, servicer capacity limits</li>
                    <li><strong>Bank Cooperation:</strong> Mixed—voluntary means variable effort</li>
                    <li><strong>Public Perception:</strong> "Wall Street over Main Street"</li>
                </ul>
            `;
        } else {
            statusHtml = `
                <h4>Implementation Status (Your Conservative Approach)</h4>
                <ul>
                    <li><strong>Program Size:</strong> $${75 - gameState.funds} billion committed</li>
                    <li><strong>Modifications Started:</strong> 320,000</li>
                    <li><strong>Bank Health:</strong> Improving steadily, lending resuming</li>
                    <li><strong>Political Reaction:</strong> Intense anger—"You don't care"</li>
                    <li><strong>Market Response:</strong> Positive—appreciates fiscal discipline</li>
                    <li><strong>Economic Recovery:</strong> Faster than expected</li>
                    <li><strong>Your Reputation:</strong> "Wall Street's man in Washington"</li>
                </ul>
            `;
        }
        setTimeout(() => {
            const statusElement = document.getElementById('implementation-status');
            if (statusElement) {
                statusElement.innerHTML = statusHtml;
            }
        }, 100);
    }
    
    // Dynamic choice generation for scene 2
    if (sceneId === 2) {
        choices = generateScene2Choices(gameState, gameState.choices);
        
        // Update current stats
        let statsHtml = `
            <li><strong>Unemployment:</strong> ${gameState.marketConfidence > 70 ? '7.8%' : gameState.marketConfidence > 50 ? '9.2%' : '9.8%'} ${gameState.marketConfidence > 60 ? '(declining)' : '(elevated)'}</li>
            <li><strong>Housing Prices:</strong> ${gameState.publicSupport > 40 ? 'Stabilizing' : 'Still declining'}</li>
            <li><strong>Banks:</strong> ${gameState.marketConfidence > 65 ? 'Healthy, lending resumed' : gameState.marketConfidence > 45 ? 'Stable but cautious' : 'Still fragile, tight credit'}</li>
            <li><strong>Foreclosure Rate:</strong> ${gameState.publicSupport > 50 ? 'Declining' : gameState.publicSupport > 30 ? 'Elevated but slowing' : 'Still accelerating'}</li>
            <li><strong>GDP Growth:</strong> ${gameState.marketConfidence > 60 ? 'Positive' : 'Weak recovery'}</li>
            <li><strong>Your Approval Rating:</strong> ${gameState.politicalCapital > 60 ? '52%' : gameState.politicalCapital > 40 ? '38%' : '29%'}</li>
            <li><strong>Remaining TARP Funds:</strong> $${gameState.funds}B (${gameState.funds > 30 ? 'substantial cushion' : gameState.funds > 10 ? 'limited flexibility' : 'nearly depleted'})</li>
        `;
        setTimeout(() => {
            const statsElement = document.getElementById('current-stats');
            if (statsElement) {
                statsElement.innerHTML = statsHtml;
            }
        }, 100);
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
    
    // Apply relationship changes
    if (choice.effects.relationships) {
        for (let [key, value] of Object.entries(choice.effects.relationships)) {
            gameState.relationships[key] = (gameState.relationships[key] || 50) + value;
        }
    }
    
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
        score -= 15;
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
                    text: "The financial system stabilized. Banks recovered, credit flows resumed, and housing eventually recovered. No second crisis emerged. GDP growth returned by 2010. Unemployment peaked lower than feared and declined steadily."
                },
                {
                    type: "negative",
                    title: "Political Outcome: Embattled",
                    text: "You're vilified by progressives for not helping homeowners enough and by conservatives for bailouts. Congressional oversight is relentless. The Tea Party uses your policies as recruitment tools. But you survive in office."
                },
                {
                    type: "negative",
                    title: "Public Perception: 'Wall Street's Man'",
                    text: "The public sees you as someone who protected banks over families. Your legacy is contested. Some call you the person who saved the economy; others call you Wall Street's servant. The debate continues decades later."
                },
                {
                    type: "neutral",
                    title: "Geithner's Actual Words",
                    text: "\"We were never going to be able to save everyone who deserved to be saved. Our job was to prevent mass unemployment and a prolonged depression.\" You lived by this principle. History may vindicate you."
                }
            ],
            reflection: "You followed Geithner's actual playbook: overwhelming force on financial stability, modest efforts on housing, willingness to absorb criticism. By 2015, housing had recovered, unemployment was below 6%, and the financial system was healthy. But millions lost homes, and populist anger at 'bailouts' reshaped American politics. The question endures: Was preventing a depression worth the political cost and moral compromise?"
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
                    text: "You're seen as someone who fought for ordinary Americans against Wall Street. Progressive groups praise you. Your public approval is high. Congressional Democrats defend you. You become a model for future progressive economic policy."
                },
                {
                    type: "neutral",
                    title: "Economic Outcome: Mixed Results",
                    text: "Your aggressive homeowner programs helped millions avoid foreclosure. Fewer families lost homes. But forcing banks to write down debt strained their capital. Some smaller institutions failed. Credit remained tighter for longer. The recovery took 6-12 months longer than in our timeline."
                },
                {
                    type: "negative",
                    title: "Market Reaction: Uncertain",
                    text: "Financial markets were nervous about policy unpredictability. Some banks needed additional capital injections. Europe's crisis created additional vulnerability. By 2012 things stabilized, but the path was rockier."
                },
                {
                    type: "neutral",
                    title: "Historical Judgment",
                    text: "You took the opposite path from Geithner. Historians debate: did moral urgency justify economic risk? More families kept their homes, but GDP growth was slower. Different trade-offs, different costs."
                }
            ],
            reflection: "You chose moral urgency over technocratic efficiency. More families were helped directly, but the economic costs were higher. Geithner wrote: 'Larry did point out that debt crises rarely end before governments help reduce excess debt burdens, but nobody had a feasible proposal.' You tried. Whether it was worth it depends on whether you value helping individual families more than aggregate economic growth. Both matter. You chose people over numbers."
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
                    text: "The financial system remained stable while housing programs helped millions. Your balanced approach prevented both bank failures and complete political collapse. Recovery proceeded steadily."
                },
                {
                    type: "positive",
                    title: "Political Outcome: Survived",
                    text: "You took criticism from both sides but maintained enough support to continue. No one loved your choices, but enough people accepted them. You kept your job and your ability to influence policy."
                },
                {
                    type: "neutral",
                    title: "Legacy: Compromise",
                    text: "You're neither hero nor villain. Some economists praise your pragmatism; activists wish you'd done more; conservatives still criticize bailouts. But you kept the ship afloat through treacherous waters."
                }
            ],
            reflection: "You found a middle path that Geithner considered but largely rejected. Your approach may have been more politically sustainable, though possibly less economically optimal. The art of policymaking is finding acceptable compromises in impossible situations. You did that. As Geithner wrote: 'Plan beats no plan.' You had one, you executed it, and the system survived."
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
                    text: "Indecisive policy and resource depletion left you unable to respond to new shocks. When Europe's debt crisis intensified, you lacked tools to prevent contagion. The recovery stalled. Unemployment remained elevated through 2012."
                },
                {
                    type: "negative",
                    title: "Political Outcome: Discredited",
                    text: "You lost support from all sides. Markets don't trust your commitment to stability. The public doesn't believe you care about them. Congress is calling for your resignation. The President is reportedly considering replacement."
                },
                {
                    type: "negative",
                    title: "Legacy: Cautionary Tale",
                    text: "Future policymakers study your tenure as an example of how crisis management can fail when decision-makers lack clear priorities and conviction."
                }
            ],
            reflection: "Crisis management requires conviction. Trying to please everyone often means helping no one. Geithner knew this; he chose economic stability and accepted the political cost. You tried to split the difference and achieved neither goal. As Geithner wrote: 'We had to be willing to do unpopular things.' Leadership in crisis means making hard choices and living with the consequences."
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

// Add CSS class for Geithner quotes
const style = document.createElement('style');
style.textContent = `
    .geithner-quote {
        background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
        border-left: 4px solid #667eea;
        padding: 20px;
        margin: 20px 0;
        border-radius: 8px;
        font-style: italic;
        color: #2c3e50;
        line-height: 1.8;
        box-shadow: 0 4px 15px rgba(0,0,0,0.1);
    }
    
    .geithner-quote em {
        font-size: 1.05em;
    }
`;
document.head.appendChild(style);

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
        path: '',
        relationships: {
            warren: 50,
            summers: 60,
            bair: 55,
            bernanke: 70
        }
    };
    switchScreen('intro-screen');
});

document.getElementById('learn-more-btn').addEventListener('click', () => {
    switchScreen('history-screen');
});

document.getElementById('back-to-results-btn').addEventListener('click', () => {
    switchScreen('results-screen');
});

