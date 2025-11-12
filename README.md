# Tim Geithner Simulator: Foaming the Runway

An interactive decision-making game that puts you in Treasury Secretary Timothy Geithner's shoes during the 2009 housing crisis, featuring **real quotes from his memoir "Stress Test"**.

## 🎯 Two Versions Available

### 📱 **Standard Version** (`index.html`)
- **For**: General audience, undergraduates, curious citizens
- **Features**: Narrative-driven, real Geithner quotes, 3-act structure
- **Time**: 15-20 minutes
- **Focus**: Understanding the human dilemmas and political constraints

### 🎓 **Advanced Version** (`index-advanced.html`) - **NEW!**
- **For**: PhD students, researchers, policy professionals
- **Features**: Quantitative modeling, custom policy design, academic literature
- **Time**: 45-90 minutes (with exploration)
- **Focus**: Economic theory, empirical analysis, rigorous trade-offs

👉 **See [README-ADVANCED.md](README-ADVANCED.md) for full advanced documentation**

## 🎮 Overview

This educational simulator focuses on one of Geithner's most controversial decisions: how to address the housing crisis and foreclosure epidemic during the Great Recession. Using **actual quotes from Geithner's book and the historical record**, you'll face the same dilemmas he did:

- **Limited Resources**: Only ~$75 billion in TARP funds remain
- **Political Pressure**: Demands for aggressive homeowner bailouts
- **Economic Risk**: Banks are still fragile; too much stress could trigger failures
- **Moral Urgency**: Millions of families losing their homes
- **Time Constraints**: Every day matters

## The Core Dilemma

Should you prioritize:
1. **Aggressive homeowner relief** (politically popular, economically risky)
2. **Bank stability** (economically sound, politically toxic)
3. **Balanced approach** (satisfies no one fully but might work)

## ✨ Enhanced Features (v2.0)

### Real Quotes from "Stress Test"
Every major decision point, advisor opinion, and historical context includes **authentic quotes** from Timothy Geithner's memoir, making this an accurate historical simulation.

### Improved Visuals
- **Animated gradients** and subtle lighting effects
- **Smooth transitions** and hover animations
- **Professional UI** with modern design principles
- **Responsive resource meters** with visual feedback
- **Enhanced typography** and spacing

### More Nuanced Gameplay
- **Relationship tracking** with key figures (Warren, Summers, Bair, Bernanke)
- **Dynamic consequences** based on your choices
- **Branching narrative** that adapts to your strategy
- **Four possible endings** with detailed analysis
- **Additional choice in final scene** (apologetic testimony option)

## 🎯 Core Features

### Three Act Structure
- **Act 1**: Initial policy choice - set your strategy
- **Act 2**: Implementation reality - adapt to consequences
- **Act 3**: Congressional testimony - defend your choices

### Resource Management
Track four critical metrics:
- **Available Funds**: Your financial ammunition ($75B to start)
- **Political Capital**: Support from Congress and the President
- **Market Confidence**: How much Wall Street trusts you
- **Public Support**: What Main Street thinks of you

### Advisor System
Get conflicting advice from:
- Elizabeth Warren (progressive accountability)
- Larry Summers (pragmatic politics)
- Sheila Bair (conservative bank protection)
- Ben Bernanke (Federal Reserve caution)
- Your own economic team

### Multiple Endings
Your choices lead to different historical paths:
- **The Geithner Path**: Economic success, political toxicity
- **The Populist Choice**: Public hero, economic uncertainty
- **Pragmatic Balance**: Acceptable compromise
- **Worst of Both Worlds**: Failed leadership

### Educational Component
After playing, learn:
- What Geithner actually chose
- Why he made those decisions
- The ongoing historical debate about his legacy
- Alternative histories: what if he'd chosen differently?

## How to Play

### Quick Start
1. Open `index.html` in any modern web browser
2. Read the scenario introduction
3. Click "Begin Scenario"
4. Make your choices and see the consequences

### No Installation Required
This is a pure HTML/CSS/JavaScript application. No server, no dependencies, no build process.

### Browser Compatibility
Works in:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Any modern browser with JavaScript enabled

## Game Mechanics

### Decision Impact System
Every choice affects your resources:
- **Funds**: Direct spending depletes your budget
- **Political Capital**: Some choices anger Congress or the President
- **Market Confidence**: Markets react to policy signals
- **Public Support**: Citizens judge your priorities

### Cascading Consequences
- Your first major choice sets your "path" (aggressive/moderate/conservative)
- Later scenes adapt based on your path
- Decisions in earlier scenes constrain options in later scenes
- Resources can go negative (representing political crisis)

### Scoring System
Final evaluation based on three dimensions:
1. **Economic Stability**: Did you prevent further crisis?
2. **Political Survival**: Can you continue in office?
3. **Public Trust**: Do people believe you acted ethically?

Your combination of scores determines your historical legacy.

## The Historical Context

### What Actually Happened
In 2009, Timothy Geithner implemented HAMP (Home Affordable Modification Program) with approximately $50 billion. The program:
- Modified ~1 million mortgages (vs 3-4 million promised)
- Was criticized as insufficient by progressives
- Was defended by Geithner as "foaming the runway"—buying time
- Avoided triggering bank failures
- Contributed to Geithner's reputation as "Wall Street's man"

### The Debate Continues
**Critics argue**: Geithner prioritized banks over people, missed opportunity for debt forgiveness, and needlessly prolonged suffering.

**Defenders argue**: Direct homeowner bailouts are inefficient, bank stability was prerequisite for housing recovery, and preventing depression was the priority.

### The "Foaming the Runway" Concept
Geithner's metaphor: Like emergency foam on airport runways, housing programs didn't prevent the crash but gave the system time to land safely. Critics heard: "I don't care if people lose homes as long as we buy time."

## Teaching Applications

### For Policy Students
- Demonstrates tension between economic optimality and political feasibility
- Shows how resource constraints force impossible choices
- Illustrates the role of institutional fragility in policy design
- Explores moral hazard vs. systemic stability tradeoffs

### For Economics Classes
- Real-world application of crisis management theory
- Trade-offs between direct intervention and systemic approaches
- Role of market psychology and confidence in policy effectiveness
- Limits of technocratic solutions to political problems

### For Leadership Training
- Making unpopular but necessary decisions
- Defending choices under intense pressure
- Managing multiple stakeholder demands
- Long-term thinking vs. short-term political survival

## Technical Details

### File Structure
```
/tim geithner simulator/
  ├── index.html            # Main game structure with real quotes
  ├── styles.css            # Enhanced styling with animations
  ├── game-enhanced.js      # Game logic with nuanced mechanics
  ├── game.js               # Original version (deprecated)
  ├── README.md             # This file
  └── Stress Test...epub    # Source material
```

### Customization
Want to modify the game?
- **Add new scenarios**: Edit the `scenes` array in `game.js`
- **Change resource starting values**: Modify `gameState` initialization
- **Adjust scoring**: Edit `calculateEconomicScore()`, etc.
- **Add new advisors**: Add to `advisors` array in scene objects

### Future Enhancements (Ideas)
- [ ] More scenarios (Lehman, AIG, Stress Tests)
- [ ] Multi-player mode (play different roles)
- [ ] Historical data integration (real VIX, TED spread charts)
- [ ] Scenario builder (create custom crises)
- [ ] Save/load game state
- [ ] More granular choices (interest rates, specific programs)
- [ ] Random events (Europe crisis, unexpected bank failure)

## 📚 Sources

### Primary Source
- Timothy F. Geithner, *Stress Test: Reflections on Financial Crises* (Crown Publishing Group, 2014)
  - All quotes used under fair use for educational purposes

### Historical Context
- Congressional testimonies and TARP oversight reports
- Economic data from the Federal Reserve and Treasury Department
- Contemporary news coverage and analysis

## 🎨 What's New in v2.0

1. **Authentic Quotes**: Extracted 50+ real quotes from Geithner's memoir
2. **Visual Overhaul**: Animated backgrounds, smooth transitions, polished UI
3. **Deeper Gameplay**: Relationship tracking, more choice options, nuanced consequences
4. **Enhanced History Section**: Detailed account of what actually happened with real quotes
5. **Better Balance**: Economic vs. political vs. moral trade-offs more clearly delineated

## Credits

Developed as an educational tool based on Timothy Geithner's memoir "Stress Test: Reflections on Financial Crises" (2014) and the historical record of the 2008-2009 financial crisis response.

Game design and implementation by Claude (Anthropic) in collaboration with user.

## License

Educational use. Feel free to modify and share.

## Feedback

This simulator aims to teach, not advocate. The goal is to understand the genuine dilemmas policymakers face, not to vindicate or condemn any particular choice. Crisis management is hard; reasonable people disagree on the right approach.

