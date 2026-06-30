import { useState } from 'react';

export default function Projects() {
  const [activeSandbox, setActiveSandbox] = useState(null); // 'rag', 'calc', 'xai' or null

  // 1. FinCalc-AI Sandbox State
  const [calcType, setCalcType] = useState('emi');
  const [amount, setAmount] = useState(100000);
  const [rate, setRate] = useState(8.5);
  const [tenure, setTenure] = useState(5);
  const [calcResult, setCalcResult] = useState(null);
  const [aiInsight, setAiInsight] = useState('');

  // 2. Financial RAG Sandbox State
  const [ragQuery, setRagQuery] = useState('');
  const [ragSteps, setRagSteps] = useState([]);
  const [ragAnswer, setRagAnswer] = useState('');
  const [ragLoading, setRagLoading] = useState(false);

  // 3. NeuroAge XAI State
  const [selectedChannel, setSelectedChannel] = useState('FP1');
  const [xaiData, setXaiData] = useState({
    FP1: { importance: 87, state: 'High contribution to alpha rhythm anomalies.', alpha: 0.8, beta: 0.1, theta: 0.1 },
    FP2: { importance: 42, state: 'Moderate influence. Secondary surrogate correlation.', alpha: 0.4, beta: 0.4, theta: 0.2 },
    T3: { importance: 15, state: 'Low significance. Perturbation reveals background noise.', alpha: 0.1, beta: 0.3, theta: 0.6 },
    O1: { importance: 94, state: 'Critical node. Directly correlates with visual processing signals.', alpha: 0.9, beta: 0.05, theta: 0.05 },
  });

  // Calculate functions
  const runFinCalc = () => {
    const P = parseFloat(amount);
    const R = parseFloat(rate) / 12 / 100;
    const N = parseFloat(tenure) * 12;

    if (calcType === 'emi') {
      const emi = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
      const totalPayment = emi * N;
      const totalInterest = totalPayment - P;

      setCalcResult({
        primary: emi.toFixed(2),
        secondary: totalInterest.toFixed(2),
        label1: 'Monthly EMI',
        label2: 'Total Interest Payable'
      });

      setAiInsight(
        `AI Financial Advisor: A monthly EMI of ₹${emi.toFixed(0)} at ${rate}% interest rate over ${tenure} years is standard. Consider making a pre-payment annually to reduce the principal faster and save up to 20% on your total interest.`
      );
    } else {
      // SIP
      const monthlyRate = parseFloat(rate) / 12 / 100;
      const months = parseFloat(tenure) * 12;
      const totalInvested = P * months;
      const futureValue = P * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);
      const wealthGained = futureValue - totalInvested;

      setCalcResult({
        primary: futureValue.toFixed(2),
        secondary: wealthGained.toFixed(2),
        label1: 'Future Value',
        label2: 'Wealth Gained'
      });

      setAiInsight(
        `AI Financial Advisor: Investing ₹${P} monthly for ${tenure} years at an expected ${rate}% CAGR builds substantial compounding leverage. Historical data suggests consistent SIP mitigates market volatility.`
      );
    }
  };

  // Run RAG Animation
  const runRAGDemo = (e) => {
    e.preventDefault();
    if (!ragQuery.trim()) return;

    setRagLoading(true);
    setRagSteps([]);
    setRagAnswer('');

    const pipeline = [
      { log: '🔍 Normalizing query & generating embedding vector...', delay: 600 },
      { log: '📁 Querying Pinecone DB for top 3 cosine similarity chunks...', delay: 1300 },
      { log: '📄 Retrieved Document Chunk #23: "Q3 operating revenue rose by 14.2% YoY driven by enterprise cloud renewals..."', delay: 2000 },
      { log: '🤖 Piping context & query into Anthropic Claude API...', delay: 2800 },
      { log: '✅ Answer generated with confidence score: 0.98. Reducing hallucination rate.', delay: 3500 }
    ];

    pipeline.forEach((step) => {
      setTimeout(() => {
        setRagSteps((prev) => [...prev, step.log]);
        if (step.delay === 3500) {
          setRagLoading(false);
          setRagAnswer(
            `Based on the retrieved financial statement chunks, Q3 operating revenue increased by 14.2% Year-Over-Year, primarily driven by enterprise cloud contract renewals.`
          );
        }
      }, step.delay);
    });
  };

  return (
    <section id="projects" className="projects-section">
      <div className="section-header">
        <h2 className="section-title">Featured Projects</h2>
        <div className="title-bar"></div>
      </div>

      <div className="projects-grid">
        {/* Project 1: Financial RAG Application */}
        <div className="project-card">
          <div className="project-header">
            <span className="project-number">01</span>
            <div className="project-links">
              <a href="https://github.com/manasa-jonnalagadda/FINANCIAL-RAG-APP" target="_blank" rel="noopener noreferrer" className="github-link-btn" title="View Source on GitHub">
                <svg className="github-icon-svg" viewBox="0 0 24 24"><path fill="currentColor" d="M12,2A10,10 0 0,0 2,12C2,16.58 4.97,20.45 9,21.82C9.5,21.9 9.68,21.6 9.68,21.33L9.66,19.9C6.88,20.5 6.3,18.7 6.3,18.7C5.84,17.5 5.18,17.2 5.18,17.2C4.27,16.6 5.25,16.6 5.25,16.6C6.25,16.7 6.78,17.6 6.78,17.6C7.68,19.1 9.11,18.7 9.67,18.45C9.76,17.8 10,17.3 10.3,17.06C8.07,16.8 5.72,15.94 5.72,12.1C5.72,11 6.1,10.1 6.73,9.4C6.63,9.1 6.27,8 6.83,6.6C6.83,6.6 7.68,6.3 9.63,7.67C10.44,7.4 11.31,7.3 12,7.3C12.7,7.3 13.57,7.4 14.38,7.67C16.33,6.3 17.17,6.6 17.17,6.6C17.73,8 17.38,9.1 17.28,9.4C17.9,10.1 18.27,11 18.27,12.1C18.27,15.95 15.91,16.8 13.68,17.05C14.04,17.36 14.36,18 14.36,19L14.34,21.33C14.34,21.6 14.5,21.92 15,21.82C19,20.44 22,16.57 22,12A10,10 0 0,0 12,2Z"/></svg>
                GitHub
              </a>
            </div>
          </div>
          <h3 className="project-title">Financial RAG Application</h3>
          <p className="project-desc">
            A Context-Aware AI system featuring an end-to-end Retrieval-Augmented Generation (RAG) pipeline 
            optimized for financial document analysis and question answering.
          </p>
          <div className="project-bullets">
            <span>• Built PDF parser, document chunking, and semantic vector embeddings index.</span>
            <span>• Utilized semantic similarity search over vector databases for grounding contexts.</span>
            <span>• Integrated LLM APIs to generate hallucinations-free context-grounded insights.</span>
          </div>
          <div className="project-tags">
            <span>RAG</span>
            <span>Vector DB</span>
            <span>LLMs</span>
            <span>Semantic Search</span>
            <span>Python</span>
          </div>
          <button className="btn-sandbox-toggle" onClick={() => setActiveSandbox(activeSandbox === 'rag' ? null : 'rag')}>
            {activeSandbox === 'rag' ? 'Close Interactive Sandbox' : 'Test RAG Pipeline Sandbox'}
          </button>
        </div>

        {/* Project 2: FinCalc-AI */}
        <div className="project-card">
          <div className="project-header">
            <span className="project-number">02</span>
            <div className="project-links">
              <a href="https://github.com/manasa-jonnalagadda/FinCalc-AI" target="_blank" rel="noopener noreferrer" className="github-link-btn" title="View Source on GitHub">
                <svg className="github-icon-svg" viewBox="0 0 24 24"><path fill="currentColor" d="M12,2A10,10 0 0,0 2,12C2,16.58 4.97,20.45 9,21.82C9.5,21.9 9.68,21.6 9.68,21.33L9.66,19.9C6.88,20.5 6.3,18.7 6.3,18.7C5.84,17.5 5.18,17.2 5.18,17.2C4.27,16.6 5.25,16.6 5.25,16.6C6.25,16.7 6.78,17.6 6.78,17.6C7.68,19.1 9.11,18.7 9.67,18.45C9.76,17.8 10,17.3 10.3,17.06C8.07,16.8 5.72,15.94 5.72,12.1C5.72,11 6.1,10.1 6.73,9.4C6.63,9.1 6.27,8 6.83,6.6C6.83,6.6 7.68,6.3 9.63,7.67C10.44,7.4 11.31,7.3 12,7.3C12.7,7.3 13.57,7.4 14.38,7.67C16.33,6.3 17.17,6.6 17.17,6.6C17.73,8 17.38,9.1 17.28,9.4C17.9,10.1 18.27,11 18.27,12.1C18.27,15.95 15.91,16.8 13.68,17.05C14.04,17.36 14.36,18 14.36,19L14.34,21.33C14.34,21.6 14.5,21.92 15,21.82C19,20.44 22,16.57 22,12A10,10 0 0,0 12,2Z"/></svg>
                GitHub
              </a>
            </div>
          </div>
          <h3 className="project-title">FinCalc-AI</h3>
          <p className="project-desc">
            An AI-Powered financial decision assistant that supports complex calculations like EMI, SIP, ROI, 
            and provides context-appropriate financial advise.
          </p>
          <div className="project-bullets">
            <span>• Programmed interactive calculation engines for multi-modal financial algorithms.</span>
            <span>• Integrated Generative AI to supply automated, natural language advisory reports.</span>
            <span>• Structured scenario-based insights based on dynamic input configurations.</span>
          </div>
          <div className="project-tags">
            <span>Generative AI</span>
            <span>Financial Logic</span>
            <span>React</span>
            <span>CSS Grid</span>
            <span>Bootstrap</span>
          </div>
          <button className="btn-sandbox-toggle" onClick={() => setActiveSandbox(activeSandbox === 'calc' ? null : 'calc')}>
            {activeSandbox === 'calc' ? 'Close Interactive Sandbox' : 'Test Advisor Sandbox'}
          </button>
        </div>

        {/* Project 3: NeuroAge XAI Lab */}
        <div className="project-card">
          <div className="project-header">
            <span className="project-number">03</span>
            <div className="project-links">
              <a href="https://github.com/manasa-jonnalagadda/neuroage-xai-lab" target="_blank" rel="noopener noreferrer" className="github-link-btn" title="View Source on GitHub">
                <svg className="github-icon-svg" viewBox="0 0 24 24"><path fill="currentColor" d="M12,2A10,10 0 0,0 2,12C2,16.58 4.97,20.45 9,21.82C9.5,21.9 9.68,21.6 9.68,21.33L9.66,19.9C6.88,20.5 6.3,18.7 6.3,18.7C5.84,17.5 5.18,17.2 5.18,17.2C4.27,16.6 5.25,16.6 5.25,16.6C6.25,16.7 6.78,17.6 6.78,17.6C7.68,19.1 9.11,18.7 9.67,18.45C9.76,17.8 10,17.3 10.3,17.06C8.07,16.8 5.72,15.94 5.72,12.1C5.72,11 6.1,10.1 6.73,9.4C6.63,9.1 6.27,8 6.83,6.6C6.83,6.6 7.68,6.3 9.63,7.67C10.44,7.4 11.31,7.3 12,7.3C12.7,7.3 13.57,7.4 14.38,7.67C16.33,6.3 17.17,6.6 17.17,6.6C17.73,8 17.38,9.1 17.28,9.4C17.9,10.1 18.27,11 18.27,12.1C18.27,15.95 15.91,16.8 13.68,17.05C14.04,17.36 14.36,18 14.36,19L14.34,21.33C14.34,21.6 14.5,21.92 15,21.82C19,20.44 22,16.57 22,12A10,10 0 0,0 12,2Z"/></svg>
                GitHub
              </a>
            </div>
          </div>
          <h3 className="project-title">NeuroAge XAI Lab</h3>
          <p className="project-desc">
            Explainable AI framework designed to interpret deep learning black-box classifiers mapped against 
            multi-channel EEG signal datasets.
          </p>
          <div className="project-bullets">
            <span>• Created surrogate modeling and perturbation features to explain signal mappings.</span>
            <span>• Mapped EEG sensor arrays (FP1, FP2, etc.) to show activation contributions.</span>
            <span>• Managed noise filtering and dimensional reduction for biomedical processing.</span>
          </div>
          <div className="project-tags">
            <span>Explainable AI</span>
            <span>EEG Signals</span>
            <span>Biomedical ML</span>
            <span>Data Analysis</span>
            <span>Feature Mapping</span>
          </div>
          <button className="btn-sandbox-toggle" onClick={() => setActiveSandbox(activeSandbox === 'xai' ? null : 'xai')}>
            {activeSandbox === 'xai' ? 'Close Interactive Sandbox' : 'Test EEG Explainability'}
          </button>
        </div>
      </div>

      {/* Sandbox Expandable Panel */}
      {activeSandbox && (
        <div className="sandbox-panel-overlay anim-fade-in">
          <div className="sandbox-card glassmorphic">
            <div className="sandbox-header">
              <h3>
                {activeSandbox === 'rag' && '🔍 RAG System Simulator (Financial QA)'}
                {activeSandbox === 'calc' && '📈 FinCalc-AI Core Simulator'}
                {activeSandbox === 'xai' && '🧠 EEG XAI Node Contribution map'}
              </h3>
              <button className="sandbox-close" onClick={() => setActiveSandbox(null)}>×</button>
            </div>
            
            <div className="sandbox-body">
              {/* RAG Sandbox */}
              {activeSandbox === 'rag' && (
                <div className="rag-sandbox-layout">
                  <p className="sandbox-intro">
                    Ask a financial question (e.g. "What was cloud revenue growth?" or "What are outstanding debts?").
                  </p>
                  <form onSubmit={runRAGDemo} className="rag-form">
                    <input 
                      type="text" 
                      className="sandbox-input" 
                      placeholder="e.g. What was our enterprise growth in Q3?"
                      value={ragQuery}
                      onChange={(e) => setRagQuery(e.target.value)}
                    />
                    <button type="submit" className="btn btn-primary" disabled={ragLoading}>
                      {ragLoading ? 'Retrieving...' : 'Ask AI Agent'}
                    </button>
                  </form>
                  
                  <div className="rag-console">
                    <h4>RAG Pipeline Execution Logs:</h4>
                    <div className="console-box">
                      {ragSteps.length === 0 && <span className="console-placeholder">Waiting for query submission...</span>}
                      {ragSteps.map((step, idx) => (
                        <div key={idx} className="console-line">{step}</div>
                      ))}
                      {ragLoading && <div className="console-cursor">█</div>}
                    </div>
                  </div>

                  {ragAnswer && (
                    <div className="rag-answer-box anim-fade-in">
                      <h4>🤖 Grounded Generative Answer:</h4>
                      <p>{ragAnswer}</p>
                    </div>
                  )}
                </div>
              )}

              {/* FinCalc-AI Sandbox */}
              {activeSandbox === 'calc' && (
                <div className="calc-sandbox-layout">
                  <div className="calc-tabs">
                    <button 
                      className={`calc-tab ${calcType === 'emi' ? 'active' : ''}`}
                      onClick={() => { setCalcType('emi'); setCalcResult(null); }}
                    >
                      EMI Calculator
                    </button>
                    <button 
                      className={`calc-tab ${calcType === 'sip' ? 'active' : ''}`}
                      onClick={() => { setCalcType('sip'); setCalcResult(null); }}
                    >
                      SIP Wealth Forecaster
                    </button>
                  </div>

                  <div className="calc-inputs-grid">
                    <div className="input-group">
                      <label>
                        {calcType === 'emi' ? 'Loan Amount (₹)' : 'Monthly Installment (₹)'}
                      </label>
                      <input 
                        type="number" 
                        value={amount} 
                        onChange={(e) => setAmount(e.target.value)} 
                        className="sandbox-input"
                      />
                    </div>
                    <div className="input-group">
                      <label>Interest / Growth Rate (% p.a.)</label>
                      <input 
                        type="number" 
                        step="0.1" 
                        value={rate} 
                        onChange={(e) => setRate(e.target.value)} 
                        className="sandbox-input"
                      />
                    </div>
                    <div className="input-group">
                      <label>Duration ({calcType === 'emi' ? 'Years' : 'Years'})</label>
                      <input 
                        type="number" 
                        value={tenure} 
                        onChange={(e) => setTenure(e.target.value)} 
                        className="sandbox-input"
                      />
                    </div>
                  </div>

                  <button className="btn btn-primary" onClick={runFinCalc}>
                    Calculate & Run AI Advisor
                  </button>

                  {calcResult && (
                    <div className="calc-result-display anim-fade-in">
                      <div className="result-stats">
                        <div className="stat-box">
                          <span>{calcResult.label1}</span>
                          <h2>₹{parseFloat(calcResult.primary).toLocaleString('en-IN')}</h2>
                        </div>
                        <div className="stat-box">
                          <span>{calcResult.label2}</span>
                          <h2>₹{parseFloat(calcResult.secondary).toLocaleString('en-IN')}</h2>
                        </div>
                      </div>
                      <div className="advisor-box">
                        <p>{aiInsight}</p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* NeuroAge XAI Sandbox */}
              {activeSandbox === 'xai' && (
                <div className="xai-sandbox-layout">
                  <p className="sandbox-intro">
                    Select an active EEG sensor electrode channel to inspect ML model decision contributions based on perturbation analysis.
                  </p>
                  <div className="xai-electrode-grid">
                    {Object.keys(xaiData).map((chan) => (
                      <button 
                        key={chan} 
                        className={`electrode-btn ${selectedChannel === chan ? 'active' : ''}`}
                        onClick={() => setSelectedChannel(chan)}
                      >
                        {chan}
                        <span className="electrode-val">{xaiData[chan].importance}%</span>
                      </button>
                    ))}
                  </div>

                  <div className="xai-visualization anim-fade-in">
                    <div className="xai-left-metrics">
                      <h4>Channel {selectedChannel} Perturbation Profile</h4>
                      <div className="metric-bar-group">
                        <label>Alpha wave correlation ({Math.round(xaiData[selectedChannel].alpha * 100)}%)</label>
                        <div className="progress-track"><div className="progress-fill" style={{ width: `${xaiData[selectedChannel].alpha * 100}%`, backgroundColor: '#66FCF1' }}></div></div>
                      </div>
                      <div className="metric-bar-group">
                        <label>Beta wave correlation ({Math.round(xaiData[selectedChannel].beta * 100)}%)</label>
                        <div className="progress-track"><div className="progress-fill" style={{ width: `${xaiData[selectedChannel].beta * 100}%`, backgroundColor: '#8A2BE2' }}></div></div>
                      </div>
                      <div className="metric-bar-group">
                        <label>Theta wave correlation ({Math.round(xaiData[selectedChannel].theta * 100)}%)</label>
                        <div className="progress-track"><div className="progress-fill" style={{ width: `${xaiData[selectedChannel].theta * 100}%`, backgroundColor: '#45A29E' }}></div></div>
                      </div>
                    </div>

                    <div className="xai-explanation-box">
                      <div className="gauge-outer">
                        <div className="gauge-inner">
                          <h2>{xaiData[selectedChannel].importance}%</h2>
                          <span>Contribution</span>
                        </div>
                      </div>
                      <p className="explanation-text">
                        <strong>XAI Surrogate Analysis:</strong> {xaiData[selectedChannel].state}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
