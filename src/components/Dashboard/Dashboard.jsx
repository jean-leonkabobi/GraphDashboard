// src/components/Dashboard/Dashboard.jsx
import React, { useState } from 'react';
import { FaUsers, FaTicketAlt, FaChartLine, FaGlobe } from 'react-icons/fa';
import { 
  globalStats, ticketBreakdown, billingData, targetSales, 
  topCountries, monthlyChartData, retentionData 
} from '../../data/mockData';
import './Dashboard.css';

const Dashboard = () => {
  return (
    <div className="dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <div className="header-left">
          <h1 className="logo">🌙 MoonRow</h1>
          <span className="global-connect">Global Connect</span>
        </div>
        <div className="header-right">
          <div className="member-count">
            <FaUsers className="icon" />
            <span>{globalStats.totalMembers} Members</span>
          </div>
        </div>
      </div>

      {/* Today's Increase */}
      <div className="section">
        <h2 className="section-title">Today's Increase</h2>
        <div className="stats-row">
          <div className="stat-card primary">
            <div className="stat-label">Total Sales</div>
            <div className="stat-value">{globalStats.todaySales}</div>
          </div>
          <div className="stat-card secondary">
            <div className="stat-label">Total Tickets</div>
            <div className="stat-value">{globalStats.ticketPercentage}</div>
          </div>
          <div className="stat-card tertiary">
            <div className="stat-label">Total Ticket Sales</div>
            <div className="stat-value">{globalStats.totalTicketSales} <span className="stat-unit">ticket</span></div>
          </div>
        </div>

        {/* Ticket Breakdown */}
        <div className="ticket-breakdown">
          {ticketBreakdown.map((item) => (
            <div key={item.name} className="ticket-item">
              <div className="ticket-dot" style={{ backgroundColor: item.color }}></div>
              <div className="ticket-name">{item.name}</div>
              <div className="ticket-value">{item.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="two-columns">
        {/* Billing & Transactions */}
        <div className="column">
          <div className="section">
            <div className="section-header">
              <h2 className="section-title">Billing & Transactions</h2>
              <span className="performance-badge">Performing <span className="time-icon">⏱</span> 1h</span>
            </div>
            
            {billingData.map((item) => (
              <div key={item.name} className="billing-row">
                <div className="billing-info">
                  <div className="billing-name">{item.name.split('\n').map((line, i) => (
                    <React.Fragment key={i}>{line}{i === 0 && <br />}</React.Fragment>
                  ))}</div>
                  <div className="billing-percentage" style={{ color: item.color }}>
                    {item.percentage}%
                  </div>
                </div>
                <div className="billing-bar-container">
                  <div 
                    className="billing-bar" 
                    style={{ 
                      width: `${item.percentage}%`, 
                      backgroundColor: item.color 
                    }}
                  ></div>
                </div>
                <div className="billing-tickets">
                  {item.tickets.toLocaleString()} tickets
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Target Sales */}
        <div className="column">
          <div className="section">
            <h2 className="section-title">Target Sales Breakdown</h2>
            <div className="target-total">
              <div className="target-value">{targetSales.total.toLocaleString()}</div>
              <div className="target-label">Total Ticket Sales</div>
            </div>
            
            <div className="target-bars">
              {targetSales.details.map((item) => (
                <div key={item.name} className="target-row">
                  <div className="target-info">
                    <span className="target-name">{item.name}</span>
                    <span className="target-percentage" style={{ color: item.color }}>
                      {item.percentage}%
                    </span>
                  </div>
                  <div className="target-bar-container">
                    <div 
                      className="target-bar" 
                      style={{ 
                        width: `${item.percentage}%`, 
                        backgroundColor: item.color 
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            <div className="loyal-customers">
              <div className="loyal-value">{targetSales.loyalCustomers.toLocaleString()}</div>
              <div className="loyal-label">Loyal Customers</div>
              <div className="growth-stats">
                <span className="growth positive">{targetSales.growth}</span>
                <span className="growth negative">{targetSales.decline}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Top Countries */}
      <div className="section">
        <h2 className="section-title">Top Performing Countries</h2>
        <div className="countries-table">
          <div className="countries-header">
            <span>Country</span>
            <span>Percentage</span>
            <span>Ticket</span>
          </div>
          {topCountries.map((country) => (
            <div key={country.country} className="country-row">
              <div className="country-name">
                <span className="country-flag">{country.flag}</span>
                {country.country}
              </div>
              <div className="country-percentage">
                <div className="country-bar-container">
                  <div 
                    className="country-bar" 
                    style={{ 
                      width: `${country.percentage}%`,
                      backgroundColor: country.country === 'Other' ? '#666' : '#FF6B6B'
                    }}
                  ></div>
                </div>
                <span>{country.percentage}%</span>
              </div>
              <div className="country-tickets">{country.tickets.toLocaleString()}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Section */}
      <div className="two-columns">
        {/* User Retention */}
        <div className="column">
          <div className="section">
            <div className="section-header">
              <h2 className="section-title">User Retention Cohorts</h2>
              <span className="performance-badge">Performing <span className="time-icon">⏱</span> 1h</span>
            </div>
            <div className="retention-info">
              <span className="retention-label">After 8 month</span>
              <span className="retention-period">February - September</span>
            </div>
            <div className="retention-chart">
              {retentionData.map((item, index) => (
                <div key={item.month} className="retention-bar-group">
                  <div className="retention-bar-wrapper">
                    <div 
                      className="retention-bar" 
                      style={{ 
                        height: `${item.retention}%`,
                        opacity: 1 - (index * 0.08)
                      }}
                    ></div>
                  </div>
                  <span className="retention-month">{item.month}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Monthly Chart */}
        <div className="column">
          <div className="section">
            <h2 className="section-title">Monthly Chart</h2>
            <div className="chart-legend">
              <span className="legend-item"><span className="legend-dot daily"></span> Daily <strong>491</strong> tickets</span>
              <span className="legend-item"><span className="legend-dot weekly"></span> Weekly <strong>43,2%</strong></span>
              <span className="legend-item"><span className="legend-dot monthly"></span> Monthly <strong>27,5%</strong></span>
              <span className="legend-item"><span className="legend-dot annually"></span> Annually <strong>29,3%</strong></span>
            </div>
            <div className="monthly-chart">
              {monthlyChartData.map((item) => (
                <div key={item.name} className="monthly-bar-group">
                  <div className="monthly-bars">
                    <div className="monthly-bar daily" style={{ height: `${(item.daily / 510) * 100}%` }}></div>
                    <div className="monthly-bar weekly" style={{ height: `${item.weekly}%` }}></div>
                    <div className="monthly-bar monthly" style={{ height: `${item.monthly}%` }}></div>
                    <div className="monthly-bar annually" style={{ height: `${item.annually}%` }}></div>
                  </div>
                  <span className="monthly-label">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;