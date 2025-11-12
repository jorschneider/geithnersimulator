// Advanced Game State with Economic Modeling
let gameState = {
    // Financial Resources
    funds: 75,
    
    // Political/Social Metrics
    politicalCapital: 50,
    marketConfidence: 60,
    publicSupport: 30,
    
    // Economic Indicators (will be calculated dynamically)
    unemployment: 9.5,
    gdpGrowth: -2.8,
    housingPrices: 68, // Index: 100 = 2006 peak
    creditSpread: 450, // TED spread in basis points
    bankCapitalRatio: 8.2, // Tier 1 capital
    foreclosureRate: 5.4, // Annual percentage
    consumerConfidence: 45,
    
    // Program Design Parameters (PhD-level customization)
    programDesign: {
        principalReduction: 0, // Percentage of principal forgiven
        paymentReduction: 0, // Target payment-to-income ratio
        eligibilityCriteria: 'moderate', // strict, moderate, broad
        bankCompliance: 'voluntary', // voluntary, incentivized, mandated
        targetPopulation: 3000000, // Number of homeowners
        timeHorizon: 36 // Months
    },
    
    // Systemic Risk Factors
    systemicRisk: {
        bankInterconnectedness: 0.72, // 0-1 scale
        europeanExposure: 2.4, // Trillion USD
        derivativesExposure: 8.5, // Trillion USD notional
        householdDebtToGDP: 98, // Percentage
        shadowBankingSize: 10.2 // Trillion USD
    },
    
    // Stakeholder Relationships
    relationships: {
        warren: 50,
        summers: 60,
        bair: 55,
        bernanke: 70,
        congress: 45,
        banking_sector: 60,
        academia: 55
    },
    
    // Choice History
    currentScene: 0,
    choices: [],
    path: '',
    
    // Economic Theory Alignment (for PhD analysis)
    theoreticalAlignment: {
        keynesian: 50,
        austrian: 50,
        mmt: 50,
        behavioral: 50,
        institutionalist: 50
    },
    
    // Advanced Metrics
    deadweightLoss: 0, // Billions
    moralHazardIndex: 50, // 0-100
    programEfficiency: 50, // Cost per homeowner saved
    politicalSustainability: 50 // Can you maintain support?
};

// Economic Models and Multipliers
const EconomicModels = {
    // Housing multiplier effect on GDP (Case-Shiller research based)
    housingToGDP: function(housingChange) {
        // Research shows 1% housing price change = 0.05-0.15% GDP change
        // Wealth effect: $1 housing wealth increase = $0.05-0.07 consumption increase
        const wealthEffect = housingChange * 0.06;
        // Construction multiplier
        const constructionEffect = housingChange * 0.02;
        return wealthEffect + constructionEffect;
    },
    
    // Bank capital stress test (Basel III-style with market interconnectedness)
    calculateBankStress: function(programCost, principalReduction, marketConfidence) {
        // Base loss calculation
        const directLoss = programCost * principalReduction * 0.4; // Banks absorb portion
        
        // Multiplier effects based on confidence
        const confidenceMultiplier = marketConfidence < 50 ? 1.4 : 
                                     marketConfidence < 60 ? 1.2 : 1.0;
        
        // Interconnectedness amplification
        const systemicRisk = gameState.systemicRisk.bankInterconnectedness;
        const contagionFactor = 1 + (systemicRisk * 0.5);
        
        // Risk-weighted asset impact
        const rwaImpact = directLoss * confidenceMultiplier * contagionFactor;
        
        // Convert to capital ratio impact
        const capitalImpact = (rwaImpact / 100) * 0.3; // Percentage point change
        
        return capitalImpact;
    },
    
    // Foreclosure prevention calculation (evidence-based from HAMP data)
    calculateForeclosurePrevention: function(funding, paymentReduction, eligibility) {
        // Base cost per modification varies with approach
        // Deeper payment reductions require more subsidy
        const baseCost = paymentReduction > 0.35 ? 22000 : 
                        paymentReduction > 0.25 ? 35000 : 52000;
        
        // Eligibility affects both reach and cost
        const eligibilityMultipliers = {
            'broad': { reach: 1.3, cost: 1.15 }, // More people but less targeting
            'moderate': { reach: 1.0, cost: 1.0 }, // HAMP baseline
            'strict': { reach: 0.65, cost: 0.85 } // Fewer people but more efficient
        };
        const em = eligibilityMultipliers[eligibility] || eligibilityMultipliers['moderate'];
        
        // Adjusted cost per family
        const adjustedCost = baseCost * em.cost;
        
        // Potential reach
        const potentialModifications = (funding * 1e9) / adjustedCost;
        
        // Success rate factors (HAMP had ~45% re-default rate)
        const bankCooperation = gameState.relationships?.banking_sector > 60 ? 1.15 : 
                              gameState.relationships?.banking_sector < 45 ? 0.85 : 1.0;
        const programComplexity = eligibility === 'strict' ? 0.75 : 1.0; // Strict criteria = more paperwork = lower completion
        
        // Final count
        const successRate = 0.45 * bankCooperation * programComplexity;
        const actualModifications = potentialModifications * em.reach * successRate;
        
        return Math.round(actualModifications);
    },
    
    // Deadweight loss from moral hazard
    calculateDeadweightLoss: function(funding, targetingEfficiency) {
        // Inefficiency: helping those who don't need it or would succeed anyway
        const inefficiencyRate = targetingEfficiency === 'strict' ? 0.25 :
                                targetingEfficiency === 'moderate' ? 0.45 : 0.65;
        return funding * inefficiencyRate;
    },
    
    // Credit market effects
    calculateCreditSpread: function(bankStress, marketConfidence, funding) {
        // TED spread responds to bank health and confidence
        const baseSpread = 450;
        const stressEffect = bankStress * 30;
        const confidenceEffect = (60 - marketConfidence) * 5;
        const programEffect = funding > 50 ? 20 : -10;
        return Math.max(50, baseSpread + stressEffect + confidenceEffect + programEffect);
    },
    
    // Political sustainability model
    calculatePoliticalSustainability: function(publicSupport, politicalCapital, deadweightLoss, foreclosuresPrevented) {
        // Can you maintain political support for continued action?
        const publicPressure = publicSupport < 40 ? -15 : publicSupport > 60 ? 10 : 0;
        const wasteEffect = deadweightLoss > 30 ? -20 : deadweightLoss > 15 ? -10 : 0;
        const resultsBonus = foreclosuresPrevented > 2000000 ? 15 : 
                           foreclosuresPrevented > 1000000 ? 5 : -10;
        return Math.max(0, Math.min(100, politicalCapital + publicPressure + wasteEffect + resultsBonus));
    }
};

// Theoretical Frameworks for PhD Analysis
const TheoreticalFrameworks = {
    keynesian: {
        name: "New Keynesian",
        principles: [
            "Aggregate demand management is crucial during crisis",
            "Market failures justify intervention",
            "Preventing debt-deflation spiral is priority",
            "Fiscal multipliers are large in liquidity trap"
        ],
        housingPolicy: "Aggressive intervention to prevent feedback loops between housing, consumption, and unemployment",
        bankPolicy: "Stabilize first, reform later",
        tradeoff: "Accepts moral hazard risk for systemic stability",
        keyScholars: ["Stiglitz", "Krugman", "Bernanke"]
    },
    
    austrian: {
        name: "Austrian School",
        principles: [
            "Malinvestment must be liquidated",
            "Bailouts prolong adjustment, prevent recovery",
            "Moral hazard creates future crises",
            "Market prices contain essential information"
        ],
        housingPolicy: "Minimal intervention; allow prices to find natural level",
        bankPolicy: "Let weak banks fail, creative destruction works",
        tradeoff: "Accepts short-term pain for long-term health",
        keyScholars: ["Hayek", "Rothbard", "Garrison"]
    },
    
    mmt: {
        name: "Modern Monetary Theory",
        principles: [
            "Currency-issuing government can't run out of money",
            "Real constraint is inflation, not debt",
            "Direct job guarantee superior to bank bailouts",
            "Private debt is dangerous; public debt is not"
        ],
        housingPolicy: "Massive direct household debt relief via Treasury",
        bankPolicy: "Nationalize failing banks, restructure",
        tradeoff: "Accepts inflation risk for employment",
        keyScholars: ["Kelton", "Wray", "Mosler"]
    },
    
    behavioral: {
        name: "Behavioral Economics",
        principles: [
            "Reference points and loss aversion matter",
            "Fairness perceptions affect compliance",
            "Default effects and framing are powerful",
            "Bounded rationality limits optimal response"
        ],
        housingPolicy: "Design programs accounting for psychological factors and fairness concerns",
        bankPolicy: "Consider political economy constraints",
        tradeoff: "Technically suboptimal but politically sustainable",
        keyScholars: ["Shiller", "Thaler", "Kahneman"]
    },
    
    institutionalist: {
        name: "Institutional Economics",
        principles: [
            "Legal constraints and path dependence matter",
            "Power dynamics shape outcomes",
            "Institutions evolve slowly; work within them",
            "Distributional effects are first-order concerns"
        ],
        housingPolicy: "What's legally and politically feasible given existing structures",
        bankPolicy: "Reform institutions for future, but stabilize now",
        tradeoff: "Accepts constraints for pragmatic outcomes",
        keyScholars: ["Minsky", "North", "Acemoglu"]
    }
};

// Academic Literature References
const AcademicReferences = {
    housingCrisis: [
        {
            authors: "Mian & Sufi",
            year: 2014,
            title: "House of Debt",
            finding: "Household debt, not bank losses, was central to recession depth",
            implication: "Direct household relief may have been more effective than bank recapitalization"
        },
        {
            authors: "Agarwal et al.",
            year: 2017,
            title: "Policy Intervention in Debt Renegotiation",
            finding: "HAMP reduced foreclosures but at high cost per prevented default",
            implication: "Program helped but efficiency was low"
        },
        {
            authors: "Adelino, Schoar & Severino",
            year: 2016,
            title: "Loan Originations and Defaults in the Mortgage Crisis",
            finding: "Middle-income borrowers, not subprime, drove majority of defaults",
            implication: "Crisis was broader than 'subprime' narrative suggested"
        }
    ],
    
    moralHazard: [
        {
            authors: "Farhi & Tirole",
            year: 2012,
            title: "Collective Moral Hazard, Maturity Mismatch, and Systemic Bailouts",
            finding: "Expectation of bailouts encourages excessive risk-taking",
            implication: "TARP created precedent for future moral hazard"
        },
        {
            authors: "Holmström & Tirole",
            year: 1997,
            title: "Financial Intermediation, Loanable Funds, and the Real Sector",
            finding: "Liquidity provision can be optimal even with moral hazard",
            implication: "Sometimes moral hazard costs are worth paying"
        }
    ],
    
    fiscalMultipliers: [
        {
            authors: "Nakamura & Steinsson",
            year: 2014,
            title: "Fiscal Stimulus in a Monetary Union",
            finding: "Government spending multipliers can exceed 1.5 in liquidity trap",
            implication: "Fiscal intervention highly effective in 2009 context"
        },
        {
            authors: "Ramey",
            year: 2011,
            title: "Can Government Purchases Stimulate the Economy?",
            finding: "Multipliers typically 0.8-1.5, depending on circumstances",
            implication: "Effectiveness of fiscal policy is context-dependent"
        }
    ],
    
    debtOverhang: [
        {
            authors: "Myers",
            year: 1977,
            title: "Determinants of Corporate Borrowing",
            finding: "Debt overhang prevents optimal investment (corporate context)",
            implication: "Household debt overhang reduces consumption similarly"
        },
        {
            authors: "Jordà, Schularick & Taylor",
            year: 2013,
            title: "When Credit Bites Back",
            finding: "Mortgage debt crises cause deeper, longer recessions",
            implication: "Housing debt relief could have shortened recession"
        }
    ]
};

// Scenes with PhD-level complexity
const scenes = [
    {
        id: 0,
        title: "Policy Design Workshop - Theoretical Foundations",
        isAdvanced: true,
        content: `
            <div class="scene-text">
                <p>Before choosing a broad strategy, your team presents three competing <strong>theoretical frameworks</strong> for understanding the crisis and optimal response:</p>
            </div>
            
            <div class="theoretical-frameworks">
                <div class="framework">
                    <h4>Framework 1: New Keynesian Aggregate Demand</h4>
                    <p><strong>Core Thesis:</strong> The crisis is primarily a massive negative demand shock. Household debt overhang prevents consumption, creating a feedback loop (Mian & Sufi, 2014).</p>
                    <p><strong>Policy Prescription:</strong> Aggressive debt relief to restore consumption capacity. Housing relief has fiscal multiplier effects. Bank stability is necessary but not sufficient.</p>
                    <p><strong>Risk:</strong> Moral hazard, high fiscal cost, potential bank capital stress</p>
                </div>
                
                <div class="framework">
                    <h4>Framework 2: Financial Accelerator / Credit Channel</h4>
                    <p><strong>Core Thesis:</strong> The crisis is a classic financial panic (Bernanke et al., 1999). Bank capital is the binding constraint. Credit channel must be restored for recovery.</p>
                    <p><strong>Policy Prescription:</strong> Prioritize bank recapitalization and liquidity. Housing recovers endogenously once credit flows resume. Direct household support is inefficient.</p>
                    <p><strong>Risk:</strong> Political unsustainability, populist backlash, prolonged household suffering</p>
                </div>
                
                <div class="framework">
                    <h4>Framework 3: Balance Sheet Recession (Koo)</h4>
                    <p><strong>Core Thesis:</strong> Both households and banks are deleveraging simultaneously. This is a "balance sheet recession" where traditional policy is ineffective (Koo, 2008).</p>
                    <p><strong>Policy Prescription:</strong> Government must spend aggressively since private sector won't. Focus on fiscal stimulus, not micro-interventions in housing/banking.</p>
                    <p><strong>Risk:</strong> Exploding deficits, bond vigilantes, future fiscal crisis</p>
                </div>
            </div>
            
            <div class="academic-context">
                <h4>📚 Key Academic Debates (2009)</h4>
                <ul>
                    <li><strong>Mian & Sufi vs. Bernanke:</strong> Is household debt or bank capital the binding constraint?</li>
                    <li><strong>Reinhart & Rogoff:</strong> "This Time Is Different" - all debt crises are similar (disputed by later analysis)</li>
                    <li><strong>Fiscal Multiplier Debate:</strong> Are multipliers 0.5 (Barro) or 1.5+ (Romer)? This determines program effectiveness</li>
                    <li><strong>Moral Hazard:</strong> Farhi & Tirole (2012) vs. Holmström & Tirole (1997) - worth the cost?</li>
                </ul>
            </div>
            
            <div class="geithner-quote">
                <em>"We looked carefully at all the grand plans floating around for universal mortgage refinancing or widespread principal reductions, but even if there had been some way to get them through Congress, we didn't think any of them would be a fair or economically effective use of taxpayer resources."</em>
                <p><strong>Geithner's Implicit Framework:</strong> Financial accelerator + political economy constraints</p>
            </div>
        `,
        advisors: [
            {
                name: "Joseph Stiglitz",
                title: "Nobel Laureate, Columbia University",
                opinion: "The administration is repeating the mistakes of Japan in the 1990s. You need debt restructuring, not just liquidity. Mian and Sufi's research shows household balance sheets are the key. Banks should take losses—that's capitalism. Treasury is too focused on protecting bank bondholders.",
                type: "progressive",
                alignment: { keynesian: 30, austrian: -20, mmt: 20, behavioral: 10 }
            },
            {
                name: "Eugene Fama",
                title: "Nobel Laureate, University of Chicago",
                opinion: "Government intervention merely redistributes wealth—it doesn't create it. The housing boom was malinvestment that must be cleared. Bailouts prevent necessary price discovery and prolong the adjustment. Your job should be limited to preventing illegal activity and enforcing contracts.",
                type: "conservative",
                alignment: { keynesian: -30, austrian: 35, mmt: -40, behavioral: -10 }
            },
            {
                name: "Robert Shiller",
                title: "Nobel Laureate, Yale University",
                opinion: "This is fundamentally a crisis of confidence and fairness perceptions. The public sees massive banker bailouts and tiny homeowner help—this creates political instability regardless of the economics. Behavioral factors matter. Design programs that *feel* fair, even if technically suboptimal. Otherwise you lose democratic legitimacy.",
                type: "pragmatic",
                alignment: { keynesian: 15, austrian: -10, mmt: 0, behavioral: 40 }
            },
            {
                name: "Ben Bernanke",
                title: "Federal Reserve Chairman",
                opinion: "My research on the Great Depression is clear: financial system collapse causes depressions. We must prevent that at all costs. Housing programs are fine but secondary. The binding constraint is bank capital and credit availability. Once credit flows, housing will recover. We can't risk bank failures while experimenting with mortgage modifications.",
                type: "conservative",
                alignment: { keynesian: 20, austrian: -15, mmt: -20, behavioral: 5 }
            },
            {
                name: "Richard Koo",
                title: "Chief Economist, Nomura (Japan expertise)",
                opinion: "I watched Japan make these exact mistakes for 15 years. This is a balance sheet recession—both households and firms are deleveraging. The private sector won't borrow even at zero rates. Government must run massive deficits to fill the demand gap. Your housing programs are too small regardless of design. Scale matters more than efficiency.",
                type: "progressive",
                alignment: { keynesian: 25, austrian: -30, mmt: 25, behavioral: 10 }
            }
        ],
        choices: [] // Advanced version goes straight to custom policy lab
    },
    {
        id: 1,
        title: "Six Months Later - Implementation Reality",
        content: `
            <div style="text-align: center; margin-bottom: 25px;">
                <img src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=900&h=400&fit=crop&q=80" 
                     alt="Business meeting and policy discussion" 
                     style="width: 100%; max-width: 700px; height: 300px; object-fit: cover; border-radius: 12px; box-shadow: 0 6px 25px rgba(0,0,0,0.2);">
            </div>
            <div class="scene-text">
                <p>It's now six months after launching your program. The reality of implementation is setting in.</p>
                <div class="geithner-quote">
                    <em>"We couldn't legally force private owners of mortgages to give borrowers a break during tough times. The complexity of this system and the convoluted web of property rights would make it much harder to implement programs to help homeowners."</em>
                </div>
                <div id="implementation-results" class="scene-data">
                    <!-- Will be populated dynamically -->
                </div>
                <p>You're getting pressure from multiple directions. Your policy team presents you with three critical issues that have emerged:</p>
            </div>
        `,
        advisors: [],
        choices: [] // Will be generated dynamically
    },
    {
        id: 2,
        title: "Congressional Oversight Hearing",
        content: `
            <div style="text-align: center; margin-bottom: 25px;">
                <img src="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=900&h=400&fit=crop&q=80" 
                     alt="Congressional hearing room" 
                     style="width: 100%; max-width: 700px; height: 300px; object-fit: cover; border-radius: 12px; box-shadow: 0 6px 25px rgba(0,0,0,0.2);">
            </div>
            <div class="scene-text">
                <p>You're testifying before the Congressional Oversight Panel. Elizabeth Warren is grilling you.</p>
                <p><strong>Sen. Warren:</strong> "Mr. Secretary, you promised to help millions of homeowners. Where are the results?"</p>
                <div id="hearing-context" class="scene-data">
                    <!-- Will be populated dynamically -->
                </div>
                <p>How do you respond to Congress and the public?</p>
            </div>
        `,
        advisors: [],
        choices: [] // Will be generated dynamically
    },
    {
        id: 3,
        title: "Unexpected Crisis - Europe Contagion",
        content: `
            <div style="text-align: center; margin-bottom: 25px;">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&h=400&fit=crop&q=80" 
                     alt="European financial district" 
                     style="width: 100%; max-width: 700px; height: 300px; object-fit: cover; border-radius: 12px; box-shadow: 0 6px 25px rgba(0,0,0,0.2);">
            </div>
            <div class="scene-text">
                <p>Breaking news: Greece is on the verge of default. European sovereign debt crisis is spreading to Ireland, Portugal, Spain.</p>
                <p>Your team estimates U.S. banks have $2.4 trillion in European exposure. A full European meltdown could trigger another U.S. financial crisis.</p>
                <div class="geithner-quote">
                    <em>"The European crisis would become one of my biggest challenges as Treasury Secretary. Their dithering threatened to drag us back into crisis."</em>
                </div>
                <div id="europe-impact" class="scene-data">
                    <!-- Will be populated dynamically -->
                </div>
                <p>Do you have the resources and political capital to respond?</p>
            </div>
        `,
        advisors: [],
        choices: [] // Will be generated dynamically
    },
    {
        id: 4,
        title: "The Stress Test Gamble - May 2009",
        content: `
            <div style="text-align: center; margin-bottom: 25px;">
                <img src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=900&h=400&fit=crop&q=80" 
                     alt="Financial charts and market data" 
                     style="width: 100%; max-width: 700px; height: 300px; object-fit: cover; border-radius: 12px; box-shadow: 0 6px 25px rgba(0,0,0,0.2);">
            </div>
            <div class="scene-text">
                <p>You face perhaps your most consequential decision: How transparent should the bank stress tests be?</p>
                <p>Your team has completed examining the 19 largest banks. The results show capital shortfalls, but banks are fighting disclosure. They fear transparency will trigger runs.</p>
                <div class="geithner-quote">
                    <em>"The stress test was the most important thing we did. It was a gamble. If we revealed too much, we could trigger panic. If we revealed too little, nobody would believe us. But credibility required transparency."</em>
                </div>
                <div id="stress-test-context" class="scene-data">
                    <!-- Will be populated dynamically -->
                </div>
                <p>Markets are watching. Your credibility is on the line. This could either restore confidence or trigger the panic you've been fighting to prevent.</p>
                <div class="geithner-quote">
                    <em>"We needed 'overwhelming force'—show the problems, but show we had the resources and will to fix them. Half-measures wouldn't work."</em>
                </div>
            </div>
        `,
        advisors: [],
        choices: [] // Will be generated dynamically
    }
];

// Policy Lab for custom program design
function openPolicyLab() {
    const labHTML = `
        <div class="policy-lab">
            <h2>Housing Policy Laboratory</h2>
            <p class="lab-intro">Design your intervention. The model will predict economic and political outcomes based on research literature.</p>
            
            <div class="policy-parameters">
                <div class="parameter">
                    <label for="funding-slider">Total Funding: <span id="funding-value">$50B</span></label>
                    <input type="range" id="funding-slider" min="10" max="100" value="50" step="5">
                    <p class="param-note">Available TARP authority: $75B. Higher spending = more help but less reserve.</p>
                </div>
                
                <div class="parameter">
                    <label for="principal-slider">Principal Reduction: <span id="principal-value">0%</span></label>
                    <input type="range" id="principal-slider" min="0" max="40" value="0" step="5">
                    <p class="param-note">% of mortgage principal forgiven. 0% = payment reduction only (Geithner's approach). Higher = more bank stress.</p>
                </div>
                
                <div class="parameter">
                    <label for="payment-slider">Target Payment-to-Income: <span id="payment-value">31%</span></label>
                    <input type="range" id="payment-slider" min="25" max="45" value="31" step="2">
                    <p class="param-note">HAMP used 31%. Lower = more relief but costlier.</p>
                </div>
                
                <div class="parameter">
                    <label>Eligibility Criteria:</label>
                    <select id="eligibility-select">
                        <option value="strict">Strict (Only proven hardship, high documentation)</option>
                        <option value="moderate" selected>Moderate (HAMP-style)</option>
                        <option value="broad">Broad (All underwater homeowners)</option>
                    </select>
                    <p class="param-note">Broader = more help but higher deadweight loss from helping those who don't need it.</p>
                </div>
                
                <div class="parameter">
                    <label>Bank Compliance Mechanism:</label>
                    <select id="compliance-select">
                        <option value="voluntary">Voluntary (market incentives only)</option>
                        <option value="incentivized" selected>Incentivized (bonuses for participation)</option>
                        <option value="mandated">Mandated (regulatory requirement)</option>
                    </select>
                    <p class="param-note">Mandated = faster but risks bank capital stress and legal challenges.</p>
                </div>
                
                <div class="parameter">
                    <label>Include Cramdown Legislation?</label>
                    <input type="checkbox" id="cramdown-check">
                    <label for="cramdown-check">Allow bankruptcy judges to modify mortgages</label>
                    <p class="param-note">Would help but banking lobby will fight hard. Costs political capital.</p>
                </div>
            </div>
            
            <button id="run-simulation" class="primary-btn">Run Full Economic Simulation</button>
            
            <div id="simulation-results" class="simulation-results" style="display: none;">
                <!-- Results will be populated here -->
            </div>
            
            <button id="commit-to-policy" class="primary-btn" style="display: none;">Commit to This Policy</button>
        </div>
    `;
    
    document.getElementById('scene-content').innerHTML = labHTML;
    document.getElementById('advisors').innerHTML = '';
    document.getElementById('choices').innerHTML = '';
    
    // Add event listeners for simulation
    setupPolicyLabListeners();
}

// Real-time preview as sliders move
function updateLivePreview() {
    const funding = parseInt(document.getElementById('funding-slider').value);
    const principalReduction = parseInt(document.getElementById('principal-slider').value);
    const paymentTarget = parseInt(document.getElementById('payment-slider').value);
    const eligibility = document.getElementById('eligibility-select').value;
    const compliance = document.getElementById('compliance-select').value;
    const cramdown = document.getElementById('cramdown-check').checked;
    
    // Quick calculations
    const foreclosuresPrevented = EconomicModels.calculateForeclosurePrevention(
        funding, 
        (45 - paymentTarget) / 100, 
        eligibility
    );
    
    const costPerFamily = (funding * 1000000000) / foreclosuresPrevented;
    
    const bankStress = EconomicModels.calculateBankStress(
        funding,
        principalReduction / 100,
        gameState.marketConfidence
    );
    
    const deadweightLoss = EconomicModels.calculateDeadweightLoss(
        funding,
        eligibility
    );
    
    // Create or update live preview
    let previewDiv = document.getElementById('live-preview');
    if (!previewDiv) {
        previewDiv = document.createElement('div');
        previewDiv.id = 'live-preview';
        previewDiv.className = 'live-preview';
        document.querySelector('.policy-parameters').insertAdjacentElement('afterend', previewDiv);
    }
    
    const gdpEffect = (foreclosuresPrevented / 1000000) * 0.15;
    const unemploymentEffect = -(foreclosuresPrevented / 2000000) * 0.4;
    
    previewDiv.innerHTML = `
        <h3>📊 Live Impact Preview</h3>
        <div class="preview-grid">
            <div class="preview-card">
                <div class="preview-label">Foreclosures Prevented</div>
                <div class="preview-value">${Math.round(foreclosuresPrevented).toLocaleString()}</div>
                <div class="preview-note">families saved from losing homes</div>
            </div>
            <div class="preview-card">
                <div class="preview-label">Cost Per Family</div>
                <div class="preview-value">$${Math.round(costPerFamily).toLocaleString()}</div>
                <div class="preview-note">program efficiency metric</div>
            </div>
            <div class="preview-card">
                <div class="preview-label">GDP Impact</div>
                <div class="preview-value ${gdpEffect > 0.3 ? 'positive' : 'neutral'}">${gdpEffect > 0 ? '+' : ''}${gdpEffect.toFixed(2)}%</div>
                <div class="preview-note">first-year effect</div>
            </div>
            <div class="preview-card">
                <div class="preview-label">Bank Capital Stress</div>
                <div class="preview-value ${bankStress > 30 ? 'negative' : bankStress > 15 ? 'neutral' : 'positive'}">$${bankStress.toFixed(1)}B</div>
                <div class="preview-note">${bankStress > 40 ? 'HIGH RISK' : bankStress > 20 ? 'moderate risk' : 'manageable'}</div>
            </div>
            <div class="preview-card">
                <div class="preview-label">Unemployment Change</div>
                <div class="preview-value positive">${unemploymentEffect.toFixed(2)}%</div>
                <div class="preview-note">from ${gameState.unemployment.toFixed(1)}% to ${(gameState.unemployment + unemploymentEffect).toFixed(1)}%</div>
            </div>
            <div class="preview-card">
                <div class="preview-label">Deadweight Loss</div>
                <div class="preview-value ${(deadweightLoss/funding) > 0.5 ? 'negative' : 'neutral'}">$${deadweightLoss.toFixed(1)}B</div>
                <div class="preview-note">${((deadweightLoss/funding)*100).toFixed(0)}% of spending</div>
            </div>
        </div>
        <div class="preview-summary">
            <strong>Quick Assessment:</strong>
            ${funding > 65 ? '🔴 Very aggressive spending - high fiscal cost' : funding > 45 ? '🟡 Moderate spending - balanced approach' : '🟢 Conservative spending - reserves maintained'}
            ${principalReduction > 20 ? ' | 🔴 High principal reduction - significant bank stress' : principalReduction > 10 ? ' | 🟡 Moderate principal reduction' : ' | 🟢 Payment reduction only'}
            ${foreclosuresPrevented > 2000000 ? ' | 🟢 Large-scale impact' : foreclosuresPrevented > 1000000 ? ' | 🟡 Moderate impact' : ' | 🔴 Limited reach'}
        </div>
        <p style="text-align: center; margin-top: 15px; font-size: 0.9em; color: #666; font-style: italic;">
            Adjust parameters above to see impacts update in real-time. Click "Run Economic Simulation" for detailed analysis.
        </p>
    `;
}

function setupPolicyLabListeners() {
    // Update slider displays AND show real-time preview
    document.getElementById('funding-slider').addEventListener('input', (e) => {
        document.getElementById('funding-value').textContent = `$${e.target.value}B`;
        updateLivePreview();
    });
    document.getElementById('principal-slider').addEventListener('input', (e) => {
        document.getElementById('principal-value').textContent = `${e.target.value}%`;
        updateLivePreview();
    });
    document.getElementById('payment-slider').addEventListener('input', (e) => {
        document.getElementById('payment-value').textContent = `${e.target.value}%`;
        updateLivePreview();
    });
    
    // Update on dropdown changes
    document.getElementById('eligibility-select').addEventListener('change', updateLivePreview);
    document.getElementById('compliance-select').addEventListener('change', updateLivePreview);
    document.getElementById('cramdown-check').addEventListener('change', updateLivePreview);
    
    // Run full simulation
    document.getElementById('run-simulation').addEventListener('click', runPolicySimulation);
    
    // Initial preview
    updateLivePreview();
}

function runPolicySimulation() {
    const funding = parseInt(document.getElementById('funding-slider').value);
    const principalReduction = parseInt(document.getElementById('principal-slider').value);
    const paymentTarget = parseInt(document.getElementById('payment-slider').value);
    const eligibility = document.getElementById('eligibility-select').value;
    const compliance = document.getElementById('compliance-select').value;
    const cramdown = document.getElementById('cramdown-check').checked;
    
    // Run economic models
    const foreclosuresPrevented = EconomicModels.calculateForeclosurePrevention(
        funding, 
        (45 - paymentTarget) / 100, 
        eligibility
    );
    
    const bankStress = EconomicModels.calculateBankStress(
        funding,
        principalReduction / 100,
        gameState.marketConfidence
    );
    
    const deadweightLoss = EconomicModels.calculateDeadweightLoss(
        funding,
        eligibility
    );
    
    const gdpEffect = (foreclosuresPrevented / 1000000) * 0.15; // Rough multiplier
    const unemploymentEffect = -(foreclosuresPrevented / 2000000) * 0.4;
    const marketConfidenceEffect = principalReduction > 20 ? -15 : principalReduction > 10 ? -8 : -3;
    const publicSupportEffect = funding > 60 ? 25 : funding > 40 ? 15 : 8;
    const politicalCapitalEffect = cramdown ? -10 : 0;
    
    // Display results
    const resultsHTML = `
        <h3>Economic Model Predictions</h3>
        
        <div class="model-outputs">
            <div class="output-category">
                <h4>Direct Program Effects</h4>
                <ul>
                    <li><strong>Foreclosures Prevented:</strong> ${Math.round(foreclosuresPrevented).toLocaleString()} families</li>
                    <li><strong>Cost per Family Saved:</strong> $${Math.round((funding * 1000000000) / foreclosuresPrevented).toLocaleString()}</li>
                    <li><strong>Program Efficiency:</strong> ${foreclosuresPrevented > 2000000 ? 'High' : foreclosuresPrevented > 1000000 ? 'Moderate' : 'Low'}</li>
                    <li><strong>Deadweight Loss:</strong> $${deadweightLoss.toFixed(1)}B (${((deadweightLoss/funding)*100).toFixed(1)}% of spending)</li>
                </ul>
            </div>
            
            <div class="output-category">
                <h4>Macroeconomic Effects (Year 1)</h4>
                <ul>
                    <li><strong>GDP Growth Impact:</strong> ${gdpEffect > 0 ? '+' : ''}${gdpEffect.toFixed(2)}% (fiscal multiplier effect)</li>
                    <li><strong>Unemployment Change:</strong> ${unemploymentEffect.toFixed(2)}% (from ${gameState.unemployment.toFixed(1)}% to ${(gameState.unemployment + unemploymentEffect).toFixed(1)}%)</li>
                    <li><strong>Housing Price Effect:</strong> ${principalReduction > 15 ? '+2 to +4%' : '+1 to +2%'} (prevents further deterioration)</li>
                    <li><strong>Consumer Confidence:</strong> ${publicSupportEffect > 20 ? 'Large improvement' : publicSupportEffect > 10 ? 'Moderate improvement' : 'Small improvement'}</li>
                </ul>
            </div>
            
            <div class="output-category">
                <h4>Financial Sector Effects</h4>
                <ul>
                    <li><strong>Bank Capital Stress:</strong> $${bankStress.toFixed(1)}B in potential losses</li>
                    <li><strong>Tier 1 Capital Ratio:</strong> ${gameState.bankCapitalRatio.toFixed(1)}% → ${(gameState.bankCapitalRatio - bankStress/100).toFixed(1)}%</li>
                    <li><strong>Credit Spread (TED):</strong> ${gameState.creditSpread}bp → ${Math.round(gameState.creditSpread + (bankStress * 10))}bp</li>
                    <li><strong>Bank Failure Risk:</strong> ${bankStress > 40 ? 'HIGH - possible regional bank failures' : bankStress > 20 ? 'MODERATE - increased FDIC interventions likely' : 'LOW - system can absorb'}</li>
                </ul>
            </div>
            
            <div class="output-category">
                <h4>Political Economy</h4>
                <ul>
                    <li><strong>Public Support Change:</strong> ${publicSupportEffect > 0 ? '+' : ''}${publicSupportEffect} points</li>
                    <li><strong>Political Capital:</strong> ${politicalCapitalEffect !== 0 ? politicalCapitalEffect : cramdown ? '-10 (cramdown fight)' : '+5 (consensus approach)'}</li>
                    <li><strong>Banking Sector Relations:</strong> ${principalReduction > 20 ? 'Hostile' : principalReduction > 10 ? 'Strained' : 'Acceptable'}</li>
                    <li><strong>Progressive Caucus:</strong> ${funding > 60 ? 'Supportive' : funding > 40 ? 'Mixed' : 'Critical'}</li>
                </ul>
            </div>
            
            <div class="output-category">
                <h4>Moral Hazard & Long-term Effects</h4>
                <ul>
                    <li><strong>Moral Hazard Index:</strong> ${principalReduction > 25 ? 'High' : principalReduction > 10 ? 'Moderate' : 'Low'}</li>
                    <li><strong>Future Lending Standards:</strong> ${principalReduction > 20 ? 'Significantly tightened' : 'Moderately tightened'}</li>
                    <li><strong>Precedent Set:</strong> ${funding > 70 ? 'Large-scale household bailouts expected in future crises' : 'Limited government intervention in mortgage markets'}</li>
                </ul>
            </div>
        </div>
        
        <div class="academic-assessment">
            <h4>Theoretical Framework Assessment</h4>
            <p><strong>This policy aligns with:</strong></p>
            <ul>
                ${funding > 65 ? '<li><strong>New Keynesian:</strong> Aggressive demand-side intervention (Stiglitz, Krugman)</li>' : ''}
                ${principalReduction < 10 && funding < 40 ? '<li><strong>Financial Accelerator:</strong> Prioritizing bank health (Bernanke)</li>' : ''}
                ${eligibility === 'moderate' && compliance === 'incentivized' ? '<li><strong>Behavioral/Institutional:</strong> Pragmatic constraints (Shiller, Geithner)</li>' : ''}
                ${principalReduction < 5 ? '<li><strong>Austrian concerns:</strong> Limiting moral hazard</li>' : ''}
            </ul>
        </div>
        
        <div class="literature-support">
            <h4>📚 Supporting Research</h4>
            <ul>
                <li><strong>Mian & Sufi (2014):</strong> ${funding > 50 ? 'Consistent with their recommendation for aggressive debt relief' : 'Less aggressive than their recommendations'}</li>
                <li><strong>Agarwal et al. (2017):</strong> HAMP prevented foreclosures but at $60k+ per modification. Your cost: $${Math.round((funding * 1000000000) / foreclosuresPrevented).toLocaleString()}</li>
                <li><strong>Adelino et al. (2016):</strong> ${eligibility === 'broad' ? 'Broad eligibility captures middle-income borrowers who drove defaults' : eligibility === 'strict' ? 'Strict eligibility may miss many affected families' : 'Moderate eligibility balances coverage and targeting'}</li>
            </ul>
        </div>
        
        <div class="geithner-comparison">
            <h4>Comparison to Geithner's Actual Choice</h4>
            <p>Geithner implemented HAMP with ~$50B, 0% principal reduction, 31% payment target, moderate eligibility, incentivized compliance.</p>
            <p><strong>Your design is:</strong> ${Math.abs(funding - 50) > 20 ? `${funding > 50 ? 'More' : 'Less'} aggressive on spending` : 'Similar spending level'}. 
            ${principalReduction > 10 ? 'More aggressive on principal reduction.' : 'Similar on principal (payment reduction focus).'}</p>
            ${funding === 50 && principalReduction === 0 && paymentTarget === 31 ? '<p><strong>You\'ve essentially recreated HAMP!</strong> Now you understand the constraints Geithner faced.</p>' : ''}
        </div>
    `;
    
    document.getElementById('simulation-results').innerHTML = resultsHTML;
    document.getElementById('simulation-results').style.display = 'block';
    document.getElementById('commit-to-policy').style.display = 'block';
    
    // Store custom policy in temporary variable
    window.customPolicy = {
        funding,
        principalReduction,
        paymentTarget,
        eligibility,
        compliance,
        cramdown,
        effects: {
            funds: -funding,
            politicalCapital: politicalCapitalEffect,
            publicSupport: publicSupportEffect,
            marketConfidence: marketConfidenceEffect,
            unemployment: unemploymentEffect,
            gdpGrowth: gdpEffect,
            bankCapitalRatio: -bankStress/100,
            foreclosureRate: -(foreclosuresPrevented / 2000000),
            deadweightLoss: deadweightLoss
        }
    };
    
    document.getElementById('commit-to-policy').onclick = () => {
        handleChoice({
            id: 'custom',
            text: 'Custom Policy',
            effects: window.customPolicy.effects,
            path: 'custom'
        });
    };
}

// Render functions (simplified for brevity)
function renderScene(sceneId) {
    const scene = scenes[sceneId];
    
    // Advanced version: Show theoretical frameworks then go straight to policy lab
    if (sceneId === 0) {
        document.getElementById('scene-title').textContent = scene.title;
        document.getElementById('scene-content').innerHTML = scene.content;
        
        // Render advisors
        if (scene.advisors) {
            const advisorsHtml = scene.advisors.map(advisor => `
                <div class="advisor ${advisor.type}">
                    <div class="advisor-name">${advisor.name}</div>
                    <div class="advisor-title">${advisor.title}</div>
                    <div class="advisor-opinion">"${advisor.opinion}"</div>
                </div>
            `).join('');
            document.getElementById('advisors').innerHTML = advisorsHtml;
        }
        
        // Show loading message then open policy lab
        document.getElementById('choices').innerHTML = '<p style="text-align: center; color: #666; font-size: 1.2em; padding: 30px; font-style: italic;">Loading policy laboratory... 🔬</p>';
        
        // Open policy lab after showing theoretical context
        setTimeout(() => {
            openPolicyLab();
        }, 2500);
    }
    
    updateResources();
}

function handleChoice(choice) {
    // Apply all effects
    if (choice.effects) {
        for (let [key, value] of Object.entries(choice.effects)) {
            if (key === 'relationships') {
                for (let [person, change] of Object.entries(value)) {
                    gameState.relationships[person] = (gameState.relationships[person] || 50) + change;
                }
            } else if (key === 'theoreticalAlignment') {
                for (let [theory, change] of Object.entries(value)) {
                    gameState.theoreticalAlignment[theory] += change;
                }
            } else if (typeof gameState[key] === 'number') {
                gameState[key] += value;
            }
        }
    }
    
    gameState.choices.push(choice);
    if (gameState.currentScene === 0) {
        gameState.path = choice.path || 'custom';
    }
    gameState.currentScene++;
    
    if (gameState.currentScene < scenes.length) {
        renderNextScene(gameState.currentScene);
    } else {
        showAdvancedResults();
    }
}

function showTransitionScreen(message, duration = 2000) {
    const gameScreen = document.getElementById('game-screen');
    const overlay = document.createElement('div');
    overlay.id = 'transition-overlay';
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%);
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease-out;
    `;
    overlay.innerHTML = `
        <div style="text-align: center; color: white;">
            <div style="font-size: 3em; margin-bottom: 20px;">⏳</div>
            <h2 style="font-size: 2em; margin-bottom: 15px;">${message}</h2>
            <div style="width: 300px; height: 4px; background: rgba(255,255,255,0.2); border-radius: 2px; overflow: hidden;">
                <div style="width: 100%; height: 100%; background: linear-gradient(90deg, #667eea, #764ba2); animation: loadBar ${duration}ms linear;"></div>
            </div>
        </div>
    `;
    
    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        @keyframes loadBar {
            from { transform: translateX(-100%); }
            to { transform: translateX(0); }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(overlay);
    
    return new Promise(resolve => {
        setTimeout(() => {
            overlay.style.opacity = '0';
            overlay.style.transition = 'opacity 0.3s';
            setTimeout(() => {
                overlay.remove();
                style.remove();
                resolve();
            }, 300);
        }, duration);
    });
}

async function renderNextScene(sceneId) {
    // Show transition
    const transitionMessages = [
        'Analyzing initial policy outcomes...',
        'Preparing for Congressional testimony...',
        'Monitoring European markets...',
        'Examining stress test results...'
    ];
    
    if (sceneId > 0 && sceneId <= transitionMessages.length) {
        await showTransitionScreen(transitionMessages[sceneId - 1], 1800);
    }
    
    const scene = scenes[sceneId];
    document.getElementById('scene-title').textContent = scene.title;
    document.getElementById('scene-content').innerHTML = scene.content;
    
    // Populate dynamic content based on scene
    if (sceneId === 1) {
        populateImplementationScene();
    } else if (sceneId === 2) {
        populateHearingScene();
    } else if (sceneId === 3) {
        populateEuropeScene();
    } else if (sceneId === 4) {
        populateStressTestScene();
    }
    
    updateResources();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function populateImplementationScene() {
    const programSpend = 75 - gameState.funds;
    const successRate = Math.random() * 0.3 + 0.35; // 35-65% success rate
    
    const resultsHTML = `
        <h4>Program Status Report</h4>
        <ul>
            <li><strong>Budget Committed:</strong> $${programSpend}B</li>
            <li><strong>Applications Received:</strong> ${(programSpend * 80000).toLocaleString()}</li>
            <li><strong>Modifications Completed:</strong> ${Math.round(programSpend * 80000 * successRate).toLocaleString()}</li>
            <li><strong>Success Rate:</strong> ${(successRate * 100).toFixed(0)}%</li>
            <li><strong>Bank Cooperation:</strong> ${gameState.bankCapitalRatio > 8.0 ? 'Good' : 'Resistant'}</li>
            <li><strong>Media Coverage:</strong> ${gameState.publicSupport > 40 ? 'Positive' : 'Critical'}</li>
        </ul>
    `;
    
    const resultsDiv = document.getElementById('implementation-results');
    if (resultsDiv) resultsDiv.innerHTML = resultsHTML;
    
    // Generate choices based on situation
    const choices = [
        {
            id: 'double_down',
            text: '<strong>Expand the Program</strong><br/>Add more funding and streamline processes. Show commitment despite criticism.',
            impact: 'Funds: -10B | Public: +10 | Political: -5',
            effects: {
                funds: -10,
                publicSupport: 10,
                politicalCapital: -5,
                marketConfidence: -5
            }
        },
        {
            id: 'stay_course',
            text: '<strong>Stay the Course</strong><br/>Defend current approach. Let the program mature. Resist pressure for changes.',
            impact: 'Public: -5 | Political: -5 | Market: +5',
            effects: {
                publicSupport: -5,
                politicalCapital: -5,
                marketConfidence: 5
            }
        },
        {
            id: 'pivot',
            text: '<strong>Pivot to Bank Recapitalization</strong><br/>Acknowledge housing limits. Refocus remaining resources on strengthening banks.',
            impact: 'Public: -15 | Political: -10 | Market: +15',
            effects: {
                publicSupport: -15,
                politicalCapital: -10,
                marketConfidence: 15,
                bankCapitalRatio: 0.5
            }
        }
    ];
    
    renderChoices(choices);
}

function populateHearingScene() {
    const programSpend = 75 - gameState.funds;
    
    // Calculate program effectiveness with nuance
    const applications = Math.round(programSpend * 80000);
    const modifications = Math.round(applications * 0.42);
    const redefaultRate = gameState.publicSupport > 45 ? 35 : 
                         gameState.publicSupport > 35 ? 42 : 48;
    const permanentHelp = Math.round(modifications * (1 - redefaultRate/100));
    
    const mediaAngle = gameState.publicSupport < 30 ? 'Hostile: "Wall Street\'s man ignoring Main Street"' :
                      gameState.publicSupport < 40 ? 'Critical: "Too little, too late for homeowners"' :
                      'Mixed: "Modest results amid unprecedented crisis"';
    
    const contextHTML = `
        <h4>Congressional Oversight Panel - Your Performance Review</h4>
        <div style="background: #fff3cd; padding: 15px; border-radius: 8px; margin-bottom: 15px; border-left: 4px solid #ffc107;">
            <strong>⚖️ Congressional Testimony:</strong> Elizabeth Warren chairs TARP oversight. 
            You're facing hostile questioning from both left (inadequate homeowner relief) and right (taxpayer waste).
        </div>
        <ul>
            <li><strong>Housing Program Budget:</strong> $${programSpend}B of $75B deployed</li>
            <li><strong>Applications Received:</strong> ${applications.toLocaleString()} homeowners</li>
            <li><strong>Modifications Completed:</strong> ${modifications.toLocaleString()} (${((modifications/applications)*100).toFixed(0)}% completion rate)</li>
            <li><strong>Permanent Solutions:</strong> ~${permanentHelp.toLocaleString()} (Re-default rate: ${redefaultRate}%)</li>
            <li><strong>Foreclosure Rate:</strong> ${gameState.foreclosureRate.toFixed(1)}% annually ${gameState.foreclosureRate > 5.2 ? '↑ Rising' : gameState.foreclosureRate < 5.0 ? '↓ Declining' : '→ Stable'}</li>
            <li><strong>Unemployment:</strong> ${gameState.unemployment.toFixed(1)}% ${gameState.unemployment > 9.3 ? '(Worsening)' : gameState.unemployment < 9.0 ? '(Improving)' : '(Stable)'}</li>
            <li><strong>Your Public Approval:</strong> ${gameState.publicSupport.toFixed(0)}% ${gameState.publicSupport < 30 ? '🔴 Toxic' : gameState.publicSupport < 40 ? '🟠 Very Low' : '🟡 Weak'}</li>
            <li><strong>Bank Capital Health:</strong> ${gameState.bankCapitalRatio.toFixed(1)}% Tier 1 ${gameState.bankCapitalRatio > 8.5 ? '(Strong)' : gameState.bankCapitalRatio > 8.0 ? '(Adequate)' : '(Stressed)'}</li>
            <li><strong>Media Narrative:</strong> ${mediaAngle}</li>
        </ul>
        
        <div style="background: #f8d7da; padding: 15px; border-radius: 8px; margin-top: 15px; border-left: 4px solid #dc3545;">
            <p style="margin: 0; color: #721c24;"><strong>Elizabeth Warren (Opening Statement):</strong></p>
            <p style="margin: 10px 0 0 0; color: #721c24; font-style: italic;">
                "Mr. Secretary, ${programSpend < 40 ? 
                    'you\'ve spent more saving banks than helping the families who bailed them out. $700 billion for Wall Street, but only $' + programSpend + ' billion for Main Street?' :
                    'while I appreciate the scale of your efforts, ' + redefaultRate + '% of modifications are failing. That\'s taxpayer money helping people who lose their homes anyway. What\'s your plan to fix this?'}"
            </p>
        </div>
        
        <div style="background: #d1ecf1; padding: 15px; border-radius: 8px; margin-top: 10px; border-left: 4px solid #17a2b8;">
            <p style="margin: 0; color: #0c5460;"><strong>Geithner's Actual Defense:</strong></p>
            <p style="margin: 10px 0 0 0; color: #0c5460; font-style: italic;">
                "I understand the frustration, but we had to stop the financial system from collapsing first. 
                Housing programs without credit availability would be meaningless. We're helping hundreds of thousands, 
                and those numbers are growing. The alternative was far worse."
            </p>
        </div>
    `;
    
    const contextDiv = document.getElementById('hearing-context');
    if (contextDiv) contextDiv.innerHTML = contextHTML;
    
    const choices = [
        {
            id: 'defiant',
            text: '<strong>Defend Your Record</strong><br/>"We prevented a depression. The system is stable. More would have been reckless."',
            impact: 'Public: -10 | Political: -15 | Market: +15',
            effects: {
                publicSupport: -10,
                politicalCapital: -15,
                marketConfidence: 15
            }
        },
        {
            id: 'empathetic',
            text: '<strong>Show Empathy</strong><br/>"I wish we could do more. We\'re constrained by resources and law. But we\'re helping hundreds of thousands."',
            impact: 'Public: +5 | Political: +5 | Market: 0',
            effects: {
                publicSupport: 5,
                politicalCapital: 5
            }
        },
        {
            id: 'promise_more',
            text: '<strong>Promise Additional Action</strong><br/>"You\'re right. We\'ll do more. I commit to expanding the program."',
            impact: 'Funds: -15B | Public: +15 | Political: +10 | Market: -10',
            effects: {
                funds: -15,
                publicSupport: 15,
                politicalCapital: 10,
                marketConfidence: -10
            }
        }
    ];
    
    renderChoices(choices);
}

function populateEuropeScene() {
    // Calculate contagion risk based on game state
    const baseContagionRisk = 45; // percent chance of crisis spreading
    const bankHealthMultiplier = (10 - gameState.bankCapitalRatio) * 3;
    const marketConfidenceDiscount = (70 - gameState.marketConfidence) * 0.4;
    const contagionRisk = Math.min(95, Math.max(15, 
        baseContagionRisk + bankHealthMultiplier + marketConfidenceDiscount
    ));
    
    // Calculate U.S. economic impact scenarios
    const usExposure = 2.4; // trillion
    const potentialLosses = usExposure * 0.15; // 15% haircut scenario
    const gdpImpact = -1.2; // percentage points
    const jobLosses = 2.5; // million
    
    const politicalViability = gameState.publicSupport > 45 && gameState.politicalCapital > 40;
    
    const impactHTML = `
        <h4>Geopolitical & Economic Crisis Assessment</h4>
        <div style="background: #f8d7da; padding: 15px; border-radius: 8px; margin-bottom: 15px; border-left: 4px solid #dc3545;">
            <strong>🌍 Contagion Risk Analysis:</strong> ${contagionRisk.toFixed(0)}% probability of U.S. crisis if Europe collapses
            ${contagionRisk > 70 ? ' - <strong style="color: #721c24;">CRITICAL THREAT</strong>' :
              contagionRisk > 50 ? ' - <strong style="color: #721c24;">High Risk</strong>' :
              ' - Moderate Risk'}
        </div>
        <ul>
            <li><strong>U.S. Bank Direct Exposure:</strong> $${usExposure} trillion to European sovereign debt</li>
            <li><strong>Estimated Losses (Default Scenario):</strong> $${(potentialLosses).toFixed(1)} trillion</li>
            <li><strong>U.S. Banks Most Exposed:</strong> Citigroup, JPMorgan, Bank of America, Goldman Sachs</li>
            <li><strong>Projected U.S. GDP Impact:</strong> ${gdpImpact}% if contagion spreads</li>
            <li><strong>Potential Job Losses:</strong> ${jobLosses}M additional unemployment</li>
            <li><strong>Credit Market Impact:</strong> TED spread could spike to 500+ bps (currently ${gameState.creditSpread.toFixed(0)})</li>
        </ul>
        
        <div style="background: #d1ecf1; padding: 15px; border-radius: 8px; margin: 15px 0; border-left: 4px solid #17a2b8;">
            <h4 style="margin: 0 0 10px 0; color: #0c5460;">Your Resources & Constraints</h4>
            <ul style="margin: 0; color: #0c5460;">
                <li><strong>Remaining TARP Funds:</strong> $${gameState.funds}B ${gameState.funds < 30 ? '⚠️ Limited' : gameState.funds > 50 ? '✓ Adequate' : 'Moderate'}</li>
                <li><strong>Political Capital:</strong> ${gameState.politicalCapital}/100 ${!politicalViability ? '⚠️ Too weak for major international commitment' : '✓ Sufficient for action'}</li>
                <li><strong>Public Support:</strong> ${gameState.publicSupport.toFixed(0)}% ${gameState.publicSupport < 35 ? '🔴 Hostile - "Fix America first"' : gameState.publicSupport < 45 ? '🟠 Skeptical of foreign aid' : '🟡 Nervous but manageable'}</li>
                <li><strong>IMF Funding Need:</strong> $500B+ for credible European backstop</li>
                <li><strong>U.S. Share (typical):</strong> ~17% = $85B commitment</li>
            </ul>
        </div>
        
        <div style="background: #fff3cd; padding: 15px; border-radius: 8px; border-left: 4px solid #ffc107;">
            <p style="margin: 0;"><strong>⚖️ The Dilemma:</strong></p>
            <p style="margin: 10px 0 0 0;">
                ${gameState.funds < 30 ?
                    'You lack the resources for major IMF support after your housing spending. But doing nothing risks undoing all your domestic stabilization work.' :
                    politicalViability ?
                    'You have resources and political standing to act. But the American people are furious about bailouts. "Why are we saving Europe when Americans are suffering?"' :
                    'Technically you have funds, but you lack political capital. Congress will revolt if you commit billions more to foreign aid during a domestic crisis.'
                }
            </p>
        </div>
        
        <div class="geithner-quote" style="margin-top: 15px;">
            <em>"The European crisis was maddening. We had just stabilized our system, and their dithering threatened to pull us back in. But we couldn't simply take over their problem. They had to want to save themselves first."</em>
        </div>
    `;
    
    const impactDiv = document.getElementById('europe-impact');
    if (impactDiv) impactDiv.innerHTML = impactHTML;
    
    const choices = [];
    
    if (gameState.funds > 20) {
        choices.push({
            id: 'support_imf',
            text: '<strong>Support Large IMF Package</strong><br/>Pledge U.S. backing for $500B+ European rescue. Prevent contagion.',
            impact: 'Funds: -20B | Political: -20 | Market: +20',
            effects: {
                funds: -20,
                politicalCapital: -20,
                marketConfidence: 20
            }
        });
    }
    
    choices.push(
        {
            id: 'limited_support',
            text: '<strong>Limited Support</strong><br/>Provide modest backing. Pressure Europeans to do more themselves.',
            impact: 'Funds: -5B | Political: -10 | Market: +10',
            effects: {
                funds: -5,
                politicalCapital: -10,
                marketConfidence: 10
            }
        },
        {
            id: 'domestic_focus',
            text: '<strong>Focus on Domestic Preparation</strong><br/>Stress test U.S. banks for European exposure. Let Europe handle its own crisis.',
            impact: 'Public: +5 | Political: +5 | Market: -5',
            effects: {
                publicSupport: 5,
                politicalCapital: 5,
                marketConfidence: -5
            }
        }
    );
    
    renderChoices(choices);
}

function populateStressTestScene() {
    // More sophisticated capital gap calculation based on game state
    const programSpend = 75 - gameState.funds;
    const housingImpact = programSpend * 0.3; // Housing support helps banks somewhat
    const baselineGap = 75; // Historical SCAP found $75B shortfall
    const marketAdjustment = (70 - gameState.marketConfidence) * 0.4; // Lower confidence = worse scenarios
    
    const capitalGap = Math.max(35, Math.round(baselineGap - housingImpact + marketAdjustment));
    const upperBound = Math.round(capitalGap * 1.4); // Range of uncertainty
    
    // Calculate which banks are at risk
    const totalBanks = 19;
    const banksNeedingCapital = gameState.marketConfidence < 50 ? 10 : 
                               gameState.marketConfidence < 60 ? 8 : 
                               gameState.marketConfidence < 70 ? 5 : 3;
    
    const contextHTML = `
        <h4>Supervisory Capital Assessment Program (SCAP) - Classified Results</h4>
        <ul>
            <li><strong>Banks Examined:</strong> ${totalBanks} largest U.S. institutions (>$100B assets)</li>
            <li><strong>Banks Requiring Capital:</strong> ${banksNeedingCapital} institutions</li>
            <li><strong>Total Capital Shortfall:</strong> $${capitalGap}B (baseline) to $${upperBound}B (more adverse)</li>
            <li><strong>Your Remaining TARP Authority:</strong> $${gameState.funds}B ${gameState.funds >= capitalGap ? '✓ Sufficient for baseline' : '⚠️ Below baseline needs'}</li>
            <li><strong>Current Tier 1 Capital Ratio:</strong> ${gameState.bankCapitalRatio.toFixed(1)}% (${gameState.bankCapitalRatio > 8.5 ? 'Adequate' : gameState.bankCapitalRatio > 7.0 ? 'Weak' : 'Critical'})</li>
            <li><strong>Market Confidence:</strong> ${gameState.marketConfidence.toFixed(0)}% (${gameState.marketConfidence < 50 ? 'Crisis of trust' : gameState.marketConfidence < 60 ? 'Very skeptical' : gameState.marketConfidence < 70 ? 'Cautious' : 'Improving'})</li>
            <li><strong>Public Support:</strong> ${gameState.publicSupport.toFixed(0)}% ${gameState.publicSupport < 35 ? '(Nobody trusts you)' : gameState.publicSupport < 50 ? '(Weak political position)' : '(Stable)'}</li>
            <li><strong>Credit Market Stress:</strong> TED Spread ${gameState.creditSpread.toFixed(0)}bps ${gameState.creditSpread > 300 ? '(Frozen)' : gameState.creditSpread > 200 ? '(Stressed)' : '(Improving)'}</li>
        </ul>
        <div style="background: #fff3cd; padding: 15px; border-radius: 8px; margin-top: 15px; border-left: 4px solid #ffc107;">
            <p style="margin: 0;"><strong>⚠️ The Core Dilemma:</strong></p>
            <p style="margin: 10px 0 0 0;">${gameState.funds >= capitalGap + 20 ? 
                'You have the resources for "overwhelming force" - full transparency backed by credible capital support. But banks are lobbying hard against disclosure, fearing panic.' : 
                gameState.funds >= capitalGap ?
                'You have just enough resources to cover the baseline scenario. Full transparency is a calculated gamble - if markets trust you, it works. If not, panic.' :
                '<strong>You lack sufficient TARP funds for the worst-case scenario.</strong> Full transparency could expose you can\'t backstop all banks. But opacity destroys credibility you desperately need.'
            }</p>
            <p style="margin: 10px 0 0 0; font-style: italic; color: #666;">Historical note: Geithner chose "overwhelming force" - publish everything, commit to forcing capital raises, back it with resources. It was the turning point.</p>
        </div>
    `;
    
    const contextDiv = document.getElementById('stress-test-context');
    if (contextDiv) contextDiv.innerHTML = contextHTML;
    
    // Dynamic advisor perspectives based on context
    const advisors = [];
    
    if (gameState.funds < capitalGap) {
        advisors.push({
            name: 'Larry Summers (NEC Director)',
            perspective: `<strong style="color: #e74c3c;">⚠️ Critical Warning:</strong> "We don't have enough TARP money left. If we go transparent and markets don't buy it, we're toast. But if we hide the results, we lose all credibility. This is an impossible choice."`,
            tone: 'worried'
        });
    } else {
        advisors.push({
            name: 'Larry Summers (NEC Director)',
            perspective: `"We have the firepower. The question is whether we're willing to use it on banks after spending on housing. Wall Street versus Main Street again."`,
            tone: 'analytical'
        });
    }
    
    advisors.push({
        name: 'Ben Bernanke (Fed Chair)',
        perspective: gameState.marketConfidence < 55 ? 
            `"The Fed's analysis shows markets are near a tipping point. Either we restore credibility with full transparency, or we risk another Lehman moment. Half-measures won't work."` :
            `"Markets are stabilizing but fragile. Transparency with credible backstops could cement confidence. We need to show we know the problems AND can solve them."`,
        tone: 'technical'
    });
    
    if (gameState.publicSupport < 40) {
        advisors.push({
            name: 'Congressional Leadership',
            perspective: `<strong style="color: #e74c3c;">Hostile:</strong> "More bailouts? The American people are furious. If you give banks more money after TARP, you're finished politically. They want prosecutions, not handouts."`,
            tone: 'political'
        });
    }
    
    advisors.push({
        name: 'Banking Industry (Private)',
        perspective: `<span style="color: #c0392b; font-weight: bold;">[Intense Lobbying]</span> "Publishing our capital needs will trigger runs. Depositors will panic. Short sellers will attack. You'll cause the crisis you're trying to prevent. Keep the results confidential."`,
        tone: 'self-interested'
    });
    
    // Render advisors
    if (advisors.length > 0) {
        const advisorsHTML = advisors.map(adv => `
            <div class="advisor-card" style="background: white; padding: 20px; border-radius: 12px; margin-bottom: 15px; border-left: 4px solid ${adv.tone === 'worried' ? '#e74c3c' : adv.tone === 'political' ? '#9b59b6' : '#3498db'}; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
                <div style="font-weight: bold; color: #2c3e50; margin-bottom: 8px;">${adv.name}</div>
                <div style="line-height: 1.6; color: #555;">${adv.perspective}</div>
            </div>
        `).join('');
        
        document.getElementById('advisors').innerHTML = `
            <div style="margin: 30px 0;">
                <h3 style="color: #2c3e50; margin-bottom: 20px;">📊 Stakeholder Perspectives</h3>
                ${advisorsHTML}
            </div>
        `;
    }
    
    const choices = [
        {
            id: 'full_transparency',
            text: '<strong>Full Public Disclosure</strong><br/>Publish all results, bank-by-bank capital needs, detailed stress scenarios. Commit to forcing capital raises. Geithner\'s actual choice: "overwhelming force."',
            impact: `Political: ${gameState.publicSupport < 40 ? '-10' : '+15'} | Public: +20 | Market: ${gameState.funds >= capitalGap ? '+25' : '-10 (panic)'}`,
            effects: {
                politicalCapital: gameState.publicSupport < 40 ? -10 : 15,
                publicSupport: 20,
                marketConfidence: gameState.funds >= capitalGap ? 25 : -10,
                bankCapitalRatio: 1.5
            }
        },
        {
            id: 'partial_disclosure',
            text: '<strong>Partial Disclosure</strong><br/>Reveal aggregate results and broad categories. Disclose which banks need capital but not exact amounts. Balance transparency with stability.',
            impact: 'Political: +5 | Public: +5 | Market: +10',
            effects: {
                politicalCapital: 5,
                publicSupport: 5,
                marketConfidence: 10,
                bankCapitalRatio: 0.8
            }
        },
        {
            id: 'minimal_disclosure',
            text: '<strong>Minimal Disclosure</strong><br/>Announce all banks passed, provide no specifics. Protect bank stability at the cost of credibility. Risk: Nobody believes you.',
            impact: 'Political: -15 | Public: -20 | Market: -5 (credibility lost)',
            effects: {
                politicalCapital: -15,
                publicSupport: -20,
                marketConfidence: -5
            }
        }
    ];
    
    // Add a 4th option if you have enough funds for overwhelming force
    if (gameState.funds >= capitalGap + 20) {
        choices.push({
            id: 'overwhelming_force',
            text: '<strong>Overwhelming Force (Geithner Doctrine)</strong><br/>Full transparency PLUS commitment of extra $20B to guarantee capital raises. Show problems AND show you can fix them. Maximum credibility, maximum cost.',
            impact: 'Funds: -20B | Political: +20 | Public: +25 | Market: +35',
            effects: {
                funds: -20,
                politicalCapital: 20,
                publicSupport: 25,
                marketConfidence: 35,
                bankCapitalRatio: 2.0
            }
        });
    }
    
    renderChoices(choices);
}

function renderChoices(choices) {
    const choicesHTML = choices.map(choice => `
        <button class="choice-btn" data-choice-id="${choice.id}">
            ${choice.text}
            <div class="choice-impact">${choice.impact}</div>
        </button>
    `).join('');
    
    document.getElementById('choices').innerHTML = choicesHTML;
    document.getElementById('advisors').innerHTML = '';
    
    document.querySelectorAll('.choice-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const choiceId = btn.getAttribute('data-choice-id');
            const choice = choices.find(c => c.id === choiceId);
            handleChoice(choice);
        });
    });
}

function updateResources() {
    document.getElementById('funds-value').textContent = `$${gameState.funds}B`;
    const unemploymentEl = document.getElementById('unemployment-value');
    if (unemploymentEl) {
        unemploymentEl.textContent = `${gameState.unemployment.toFixed(1)}%`;
    }
    const bankCapitalEl = document.getElementById('bank-capital-value');
    if (bankCapitalEl) {
        bankCapitalEl.textContent = `${gameState.bankCapitalRatio.toFixed(1)}%`;
    }
    document.getElementById('political-meter').style.width = `${Math.max(0, Math.min(100, gameState.politicalCapital))}%`;
    document.getElementById('confidence-meter').style.width = `${Math.max(0, Math.min(100, gameState.marketConfidence))}%`;
    document.getElementById('public-meter').style.width = `${Math.max(0, Math.min(100, gameState.publicSupport))}%`;
}

function showAdvancedResults() {
    // Generate comprehensive results
    const choice = gameState.choices[gameState.choices.length - 1];
    
    const resultsHTML = `
        <div class="advanced-results">
            <h2 style="text-align: center; color: #2c3e50; margin-bottom: 30px;">Your Policy Outcome</h2>
            
            <div class="results-dashboard">
                <div class="dashboard-card">
                    <h3>Program Design</h3>
                    <div class="metric-grid">
                        <div class="metric-item">
                            <div class="metric-label">Total Funding</div>
                            <div class="metric-value-large">$${75 - gameState.funds}B</div>
                        </div>
                        <div class="metric-item">
                            <div class="metric-label">Remaining Reserves</div>
                            <div class="metric-value-large">$${gameState.funds}B</div>
                        </div>
                    </div>
                </div>
                
                <div class="dashboard-card">
                    <h3>Economic Outcomes</h3>
                    <div class="metric-grid">
                        <div class="metric-item">
                            <div class="metric-label">Unemployment</div>
                            <div class="metric-value-large">${gameState.unemployment.toFixed(1)}%</div>
                            <div class="metric-change ${gameState.unemployment < 9.5 ? 'positive' : 'neutral'}">
                                ${gameState.unemployment < 9.5 ? '↓' : '→'} ${Math.abs(9.5 - gameState.unemployment).toFixed(1)}% from baseline
                            </div>
                        </div>
                        <div class="metric-item">
                            <div class="metric-label">GDP Growth</div>
                            <div class="metric-value-large">${gameState.gdpGrowth.toFixed(1)}%</div>
                            <div class="metric-change ${gameState.gdpGrowth > -2.8 ? 'positive' : 'negative'}">
                                ${gameState.gdpGrowth > -2.8 ? '↑' : '↓'} ${Math.abs(-2.8 - gameState.gdpGrowth).toFixed(1)}% from baseline
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="dashboard-card">
                    <h3>Financial System</h3>
                    <div class="metric-grid">
                        <div class="metric-item">
                            <div class="metric-label">Bank Capital Ratio</div>
                            <div class="metric-value-large">${gameState.bankCapitalRatio.toFixed(1)}%</div>
                            <div class="metric-change ${gameState.bankCapitalRatio > 8.0 ? 'positive' : 'negative'}">
                                ${gameState.bankCapitalRatio >= 8.2 ? '→' : '↓'} ${Math.abs(8.2 - gameState.bankCapitalRatio).toFixed(1)}% from baseline
                            </div>
                        </div>
                        <div class="metric-item">
                            <div class="metric-label">Market Confidence</div>
                            <div class="metric-value-large">${gameState.marketConfidence}/100</div>
                            <div class="metric-change ${gameState.marketConfidence > 55 ? 'positive' : 'negative'}">
                                ${gameState.marketConfidence >= 60 ? '→' : gameState.marketConfidence > 60 ? '↑' : '↓'} ${Math.abs(60 - gameState.marketConfidence)} from baseline
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="dashboard-card">
                    <h3>Political Standing</h3>
                    <div class="metric-grid">
                        <div class="metric-item">
                            <div class="metric-label">Political Capital</div>
                            <div class="metric-value-large">${gameState.politicalCapital}/100</div>
                            <div class="metric-change ${gameState.politicalCapital > 45 ? 'positive' : 'negative'}">
                                ${gameState.politicalCapital >= 50 ? '→' : gameState.politicalCapital > 50 ? '↑' : '↓'} ${Math.abs(50 - gameState.politicalCapital)} from baseline
                            </div>
                        </div>
                        <div class="metric-item">
                            <div class="metric-label">Public Support</div>
                            <div class="metric-value-large">${gameState.publicSupport}/100</div>
                            <div class="metric-change ${gameState.publicSupport > 25 ? 'positive' : 'negative'}">
                                ${gameState.publicSupport >= 30 ? '→' : gameState.publicSupport > 30 ? '↑' : '↓'} ${Math.abs(30 - gameState.publicSupport)} from baseline
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="counterfactual-section">
                <h3>Comparison to Geithner's Actual Choice (HAMP)</h3>
                <div class="counterfactual-scenarios">
                    <div class="scenario-card">
                        <h4>Your Policy</h4>
                        <div class="scenario-outcome">
                            <strong>Spending:</strong> $${75 - gameState.funds}B<br>
                            <strong>Unemployment Impact:</strong> ${(9.5 - gameState.unemployment).toFixed(2)}% reduction<br>
                            <strong>Bank Health:</strong> ${gameState.bankCapitalRatio > 8.0 ? '✓ Stable' : '⚠ Stressed'}<br>
                            <strong>Political Support:</strong> ${gameState.publicSupport}/100
                        </div>
                    </div>
                    
                    <div class="scenario-card">
                        <h4>Geithner's Actual HAMP</h4>
                        <div class="scenario-outcome">
                            <strong>Spending:</strong> ~$50B<br>
                            <strong>Unemployment Impact:</strong> ~-0.3% reduction<br>
                            <strong>Bank Health:</strong> ✓ Maintained<br>
                            <strong>Political Support:</strong> ~35/100
                        </div>
                    </div>
                </div>
                
                <div style="background: white; padding: 25px; border-radius: 12px; margin-top: 20px;">
                    <h4>Key Differences</h4>
                    <ul style="line-height: 1.8;">
                        ${(75 - gameState.funds) > 60 ? '<li><strong>You spent more aggressively</strong> than Geithner, prioritizing immediate homeowner relief over fiscal reserves.</li>' : ''}
                        ${(75 - gameState.funds) < 40 ? '<li><strong>You spent more conservatively</strong> than Geithner, preserving resources for potential future crises.</li>' : ''}
                        ${gameState.publicSupport > 40 ? '<li><strong>Your approach has stronger public support</strong> than Geithner achieved.</li>' : '<li><strong>Like Geithner, you face significant public criticism</strong> for your choices.</li>'}
                        ${gameState.bankCapitalRatio < 8.0 ? '<li><strong>Your policy creates more bank stress</strong> than HAMP did, risking financial stability.</li>' : '<li><strong>You maintained bank health</strong> similar to or better than Geithner.</li>'}
                        ${gameState.politicalCapital < 40 ? '<li><strong>You have limited political capital remaining</strong> for future initiatives.</li>' : '<li><strong>You retained political capital</strong> for future policy fights.</li>'}
                    </ul>
                </div>
            </div>
            
            <div class="reflection">
                <h3>Your Treasury Secretary Legacy</h3>
                <p><strong>What you learned:</strong> Crisis management requires making impossible choices with incomplete information under extreme time pressure. There are no perfect solutions.</p>
                
                <h4>Your Crisis Management Style</h4>
                ${gameState.choices.length >= 5 ? `
                <ul style="line-height: 1.8;">
                    <li><strong>Initial Housing Approach:</strong> ${(75 - gameState.funds) > 60 ? 'Very aggressive - prioritized immediate relief' : (75 - gameState.funds) > 40 ? 'Moderate - balanced approach' : 'Conservative - preserved resources'}</li>
                    <li><strong>Implementation:</strong> ${gameState.choices[1]?.id === 'double_down' ? 'Doubled down when criticized' : gameState.choices[1]?.id === 'pivot' ? 'Pivoted to banks quickly' : 'Stayed the course despite pressure'}</li>
                    <li><strong>Congressional Relations:</strong> ${gameState.choices[2]?.id === 'promise_more' ? 'Made new commitments under pressure' : gameState.choices[2]?.id === 'defiant' ? 'Defended record defiantly' : 'Showed empathy but held firm'}</li>
                    <li><strong>International Crisis:</strong> ${gameState.choices[3]?.id === 'support_imf' ? 'Internationalist - backed Europe heavily' : gameState.choices[3]?.id === 'domestic_focus' ? 'America First approach' : 'Balanced response'}</li>
                    ${gameState.choices[4] ? `<li><strong>Transparency:</strong> ${gameState.choices[4].id === 'overwhelming_force' ? 'Full Geithner - overwhelming force' : gameState.choices[4].id === 'full_transparency' ? 'Highly transparent' : gameState.choices[4].id === 'partial_disclosure' ? 'Moderately transparent' : 'Opaque, protected banks'}</li>` : ''}
                </ul>
                ` : ''}
                
                <h4>Compared to Geithner</h4>
                <p>${gameState.publicSupport > 50 ? '<strong>You were more popular than Geithner</strong> - You maintained public support by being more responsive to political pressure. But did you compromise economic outcomes?' : '<strong>Like Geithner, you prioritized economic outcomes over popularity.</strong> You absorbed political criticism to do what you thought was right. History will judge if you were correct.'}</p>
                <p>${gameState.funds < 20 ? '<strong>You spent more aggressively than Geithner.</strong> You left little in reserve. If another crisis hit, you\'d have limited options.' : gameState.funds > 50 ? '<strong>You were more fiscally conservative than Geithner.</strong> You preserved resources but perhaps helped fewer people in immediate need.' : '<strong>Your fiscal approach was similar to Geithner\'s.</strong> You balanced present needs with future flexibility.'}</p>
                <p>${gameState.marketConfidence > 70 ? '<strong>You achieved stronger market confidence than Geithner initially did.</strong> Wall Street trusts you, which helps the economy but feeds the "Wall Street\'s man" critique.' : gameState.marketConfidence < 50 ? '<strong>Markets are less confident than they were under Geithner.</strong> This could slow recovery and increase borrowing costs.' : '<strong>Market confidence is similar to what Geithner achieved.</strong> Stable but not enthusiastic.'}</p>
                
                <h4>The Geithner Question</h4>
                <p>Was he right to prioritize financial system stability over direct homeowner relief? Your choices reveal your answer: ${(75 - gameState.funds) > 60 ? '<strong>No - more could and should have been done for homeowners.</strong>' : (75 - gameState.funds) < 40 ? '<strong>Geithner spent too much on housing - bank stability matters most.</strong>' : '<strong>His balance was roughly right given the constraints.</strong>'}</p>
                
                <p style="margin-top: 20px;"><em>In reality, by 2015: housing recovered, unemployment fell to 5%, no major bank failures occurred, but millions lost homes and populist anger at bailouts reshaped American politics. Was it worth it?</em></p>
            </div>
        </div>
    `;
    
    document.getElementById('results-content').innerHTML = resultsHTML;
    document.getElementById('results-title').textContent = 'Your Policy Results';
    switchScreen('results-screen');
    
    // Add data visualizations after DOM update
    setTimeout(() => {
        renderResultsCharts();
    }, 100);
}

// Data Visualization Function
function renderResultsCharts() {
    const programSpend = 75 - gameState.funds;
    
    // Add canvas elements for charts
    const chartsSection = document.createElement('div');
    chartsSection.className = 'charts-section';
    chartsSection.style.cssText = 'margin-top: 40px;';
    chartsSection.innerHTML = `
        <h2 style="text-align: center; color: #2c3e50; margin-bottom: 30px;">📊 Visual Analysis</h2>
        
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(450px, 1fr)); gap: 30px; margin-bottom: 30px;">
            <div class="chart-container">
                <h4>Your Outcomes vs. Geithner's Actual Policy (HAMP)</h4>
                <canvas id="comparisonChart"></canvas>
            </div>
            
            <div class="chart-container">
                <h4>Resource Allocation & Balance</h4>
                <canvas id="resourceChart"></canvas>
            </div>
        </div>
        
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(450px, 1fr)); gap: 30px;">
            <div class="chart-container">
                <h4>Economic Indicators - Your Trajectory</h4>
                <canvas id="economicChart"></canvas>
            </div>
            
            <div class="chart-container">
                <h4>Policy Priorities - Theoretical Alignment</h4>
                <canvas id="theoryChart"></canvas>
            </div>
        </div>
    `;
    
    const resultsDiv = document.querySelector('.advanced-results');
    if (resultsDiv) {
        resultsDiv.appendChild(chartsSection);
    }
    
    // Chart 1: Comparison to Geithner
    const compCtx = document.getElementById('comparisonChart');
    if (compCtx && typeof Chart !== 'undefined') {
        new Chart(compCtx, {
            type: 'bar',
            data: {
                labels: ['Funds Spent', 'Public Support', 'Market Confidence', 'Bank Capital'],
                datasets: [
                    {
                        label: 'Your Policy',
                        data: [programSpend, gameState.publicSupport, gameState.marketConfidence, gameState.bankCapitalRatio * 10],
                        backgroundColor: 'rgba(102, 126, 234, 0.7)',
                        borderColor: 'rgba(102, 126, 234, 1)',
                        borderWidth: 2
                    },
                    {
                        label: 'Geithner (HAMP)',
                        data: [50, 32, 62, 85],
                        backgroundColor: 'rgba(118, 75, 162, 0.4)',
                        borderColor: 'rgba(118, 75, 162, 1)',
                        borderWidth: 2
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'top',
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100
                    }
                }
            }
        });
    }
    
    // Chart 2: Resource Allocation
    const resCtx = document.getElementById('resourceChart');
    if (resCtx && typeof Chart !== 'undefined') {
        new Chart(resCtx, {
            type: 'doughnut',
            data: {
                labels: ['Housing Program', 'Reserves Remaining', 'Other Crisis Response'],
                datasets: [{
                    data: [programSpend, gameState.funds, Math.max(0, 25 - gameState.funds)],
                    backgroundColor: [
                        'rgba(102, 126, 234, 0.8)',
                        'rgba(46, 204, 113, 0.8)',
                        'rgba(231, 76, 60, 0.8)'
                    ],
                    borderWidth: 2,
                    borderColor: '#fff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'right',
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return context.label + ': $' + context.parsed + 'B';
                            }
                        }
                    }
                }
            }
        });
    }
    
    // Chart 3: Economic Indicators
    const econCtx = document.getElementById('economicChart');
    if (econCtx && typeof Chart !== 'undefined') {
        new Chart(econCtx, {
            type: 'radar',
            data: {
                labels: ['Employment', 'GDP Growth', 'Housing Stability', 'Credit Markets', 'Consumer Confidence'],
                datasets: [{
                    label: 'Your Outcomes (0-100 scale)',
                    data: [
                        Math.max(0, (10 - gameState.unemployment) * 10),
                        Math.max(0, (gameState.gdpGrowth + 3) * 20),
                        Math.max(0, 100 - gameState.foreclosureRate * 15),
                        Math.max(0, (500 - gameState.creditSpread) / 5),
                        gameState.consumerConfidence
                    ],
                    backgroundColor: 'rgba(102, 126, 234, 0.2)',
                    borderColor: 'rgba(102, 126, 234, 1)',
                    borderWidth: 2,
                    pointBackgroundColor: 'rgba(102, 126, 234, 1)'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            stepSize: 20
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }
    
    // Chart 4: Theoretical Alignment
    const theoryCtx = document.getElementById('theoryChart');
    if (theoryCtx && typeof Chart !== 'undefined') {
        // Infer theoretical alignment from choices
        const keynesianScore = programSpend > 60 ? 75 : programSpend > 40 ? 60 : 45;
        const austrianScore = programSpend < 30 ? 70 : programSpend < 50 ? 50 : 30;
        const mmtScore = programSpend > 65 && gameState.publicSupport > 50 ? 65 : 40;
        const marketConfidenceBias = gameState.marketConfidence > 70 ? 70 : 50;
        
        new Chart(theoryCtx, {
            type: 'polarArea',
            data: {
                labels: ['Keynesian', 'Austrian', 'MMT', 'Market-Oriented', 'Institutionalist'],
                datasets: [{
                    data: [keynesianScore, austrianScore, mmtScore, marketConfidenceBias, 55],
                    backgroundColor: [
                        'rgba(102, 126, 234, 0.7)',
                        'rgba(231, 76, 60, 0.7)',
                        'rgba(46, 204, 113, 0.7)',
                        'rgba(52, 152, 219, 0.7)',
                        'rgba(155, 89, 182, 0.7)'
                    ],
                    borderWidth: 2,
                    borderColor: '#fff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 100
                    }
                },
                plugins: {
                    legend: {
                        position: 'right'
                    }
                }
            }
        });
    }
}

function switchScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

// Initialize
document.getElementById('start-btn').addEventListener('click', () => {
    switchScreen('game-screen');
    renderScene(0);
});

document.getElementById('replay-btn').addEventListener('click', () => {
    // Reset game state completely
    gameState = {
        funds: 75,
        politicalCapital: 50,
        marketConfidence: 60,
        publicSupport: 30,
        unemployment: 9.5,
        gdpGrowth: -2.8,
        housingPrices: 68,
        creditSpread: 450,
        bankCapitalRatio: 8.2,
        foreclosureRate: 5.4,
        consumerConfidence: 45,
        programDesign: {
            principalReduction: 0,
            paymentReduction: 0,
            eligibilityCriteria: 'moderate',
            bankCompliance: 'voluntary',
            targetPopulation: 3000000,
            timeHorizon: 36
        },
        systemicRisk: {
            bankInterconnectedness: 0.72,
            europeanExposure: 2.4,
            derivativesExposure: 8.5,
            householdDebtToGDP: 98,
            shadowBankingSize: 10.2
        },
        relationships: {
            warren: 50,
            summers: 60,
            bair: 55,
            bernanke: 70,
            congress: 45,
            banking_sector: 60,
            academia: 55
        },
        currentScene: 0,
        choices: [],
        path: '',
        theoreticalAlignment: {
            keynesian: 50,
            austrian: 50,
            mmt: 50,
            behavioral: 50,
            institutionalist: 50
        },
        deadweightLoss: 0,
        moralHazardIndex: 50,
        programEfficiency: 50,
        politicalSustainability: 50
    };
    switchScreen('intro-screen');
});

document.getElementById('compare-btn').addEventListener('click', () => {
    switchScreen('references-screen');
});

document.getElementById('export-data-btn').addEventListener('click', () => {
    const data = {
        gameState: gameState,
        timestamp: new Date().toISOString(),
        version: 'advanced-v1.0'
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `geithner-simulation-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
});

document.getElementById('back-from-references-btn').addEventListener('click', () => {
    switchScreen('results-screen');
});

