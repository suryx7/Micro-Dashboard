import React, { useState, useEffect } from 'react';
import axios from 'axios';

const App = () => {
  const [analytics, setAnalytics] = useState(null);
  const [events, setEvents] = useState([]);
  const [prompt, setPrompt] = useState('');
  const [llmResult, setLlmResult] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchAnalytics();
    fetchEvents();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await axios.get('/api/analytics/summary');
      setAnalytics(response.data);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    }
  };

  const fetchEvents = async () => {
    try {
      const response = await axios.get('/api/analytics/events');
      setEvents(response.data);
    } catch (error) {
      console.error('Error fetching events:', error);
    }
  };

  const handleGeneratePrompt = async () => {
    if (!prompt.trim()) return;

    setLoading(true);
    try {
      const response = await axios.post('/api/analytics/llm-prompt', {
        prompt: prompt.trim()
      });
      setLlmResult(response.data);
    } catch (error) {
      console.error('Error generating LLM prompt:', error);
      setLlmResult({ error: 'Failed to generate prompt' });
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  return (
    <div className="dashboard">
      <div className="header">
        <h1>Micro Dashboard</h1>
        <p>Real-time analytics and insights powered by your event data</p>
      </div>

      <div className="analytics-grid">
        <div className="card">
          <h3>Overview</h3>
          {analytics ? (
            <>
              <div className="stats-grid">
                <div className="stat-item">
                  <div className="stat-value">{analytics.totalEvents}</div>
                  <div className="stat-label">Total Events</div>
                </div>
                <div className="stat-item">
                  <div className="stat-value">{analytics.uniqueUsers}</div>
                  <div className="stat-label">Unique Users</div>
                </div>
              </div>

              {analytics.actionCounts && analytics.actionCounts.length > 0 && (
                <div className="card-section">
                  <h4>Actions Breakdown</h4>
                  <div className="data-list">
                    {analytics.actionCounts.map((action, index) => (
                      <div key={index} className="data-list-item">
                        <span>{action._id}:</span>
                        <span>{action.count} events</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <p>Loading analytics data...</p>
          )}
        </div>

        <div className="card">
          <h3>Recent Events</h3>
          <div className="events-list">
            {events.length > 0 ? (
              events.slice(-10).map((event, index) => (
                <div key={index} className="event-item">
                  <div className="event-time">{formatDate(event.ts)}</div>
                  <div className="event-action">
                    {event.userId} - {event.action}
                  </div>
                  {(event.meta.page || event.meta.target || event.meta.depth) && (
                    <div className="event-meta">
                      {event.meta.page && `Page: ${event.meta.page} `}
                      {event.meta.target && `Target: ${event.meta.target} `}
                      {event.meta.depth && `Scroll: ${event.meta.depth}`}
                    </div>
                  )}
                </div>
              ))
            ) : (
              <p className="no-data">No recent events to display.</p>
            )}
          </div>
        </div>

        <div className="card">
          <h3>Page Performance & Clicks</h3>
          {analytics?.pageStats && analytics.pageStats.length > 0 ? (
            <div className="card-section">
              <h4>Page Impressions</h4>
              <div className="data-list">
                {analytics.pageStats.map((page, index) => (
                  <div key={index} className="data-list-item">
                    <span>{page._id}:</span>
                    <span>{page.count} impressions</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p className="no-data">No page impression data available.</p>
          )}

          {analytics?.targetStats && analytics.targetStats.length > 0 ? (
            <div className="card-section" style={{ marginTop: '20px' }}>
              <h4>Click Targets</h4>
              <div className="data-list">
                {analytics.targetStats.map((target, index) => (
                  <div key={index} className="data-list-item">
                    <span>{target._id}:</span>
                    <span>{target.count} clicks</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p className="no-data">No click data available.</p>
          )}
        </div>
      </div>

      <div className="llm-section">
        <div className="card">
          <h3>LLM Insights Generator</h3>
          <div className="prompt-form">
            <textarea
              className="prompt-input"
              placeholder="Enter your prompt for LLM analysis (e.g., 'Summarize user behavior patterns' or 'Identify key engagement metrics')"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
            <button
              className="generate-btn"
              onClick={handleGeneratePrompt}
              disabled={loading || !prompt.trim()}
            >
              {loading ? 'Generating...' : 'Generate Insights'}
            </button>
          </div>

          {llmResult && (
            <div className="prompt-result">
              {llmResult.enhancedPrompt && (
                <div className="result-section">
                  <h4>LLM Enhanced Context:</h4>
                  <pre>{llmResult.enhancedPrompt}</pre>
                </div>
              )}
              {llmResult.analyticsContext && (
                <div className="result-section">
                  <h4>Raw Analytics Context:</h4>
                  <pre>{JSON.stringify(llmResult.analyticsContext, null, 2)}</pre>
                </div>
              )}
              {llmResult.error && (
                <div className="error-message">
                  <h4>Error:</h4>
                  <p>{llmResult.error}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;