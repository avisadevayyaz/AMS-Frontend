import './DasboardShimmer.css';
import React from 'react';

const DashboardShimmer = () => {
    return (
        <div className="dashboard-screen py-3 shimmer-container">
            <div className="dashboard-header mb-4 shimmer-header">
                <div className="row align-items-center">
                    <div className="col-md-6">
                        <div className="shimmer-text shimmer-title mb-2 shimmer-wave"></div>
                        <div className="shimmer-text shimmer-subtitle mb-0 shimmer-wave"></div>
                    </div>
                    <div className="col-md-6 text-md-end">
                        <div className="dashboard-actions">
                            <div className="shimmer-button shimmer-button-outline me-2 shimmer-wave"></div>
                            <div className="shimmer-button shimmer-button-primary shimmer-wave"></div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row mb-4">
                {[...Array(6)].map((_, index) => (
                    <div key={index} className="col-xl-4 col-lg-3 col-md-4 col-sm-6">
                        <div className="shimmer-card shimmer-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                            <div className="card h-100 border-0 shadow-sm shimmer-card-hover">
                                <div className="card-body">
                                    <div className="d-flex align-items-center justify-content-between mb-3">
                                        <div className="shimmer-icon shimmer-pulse"></div>
                                        <div className="shimmer-trend shimmer-wave"></div>
                                    </div>
                                    <div className="shimmer-count mb-1 shimmer-wave"></div>
                                    <div className="shimmer-label shimmer-wave"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="row g-4">
                <div className="col-xl-8">
                    <div className="row">

                        <div className="col-12 mb-4">
                            <div className="card border-0 shadow-sm h-100 shimmer-fade-in" style={{ animationDelay: '0.7s' }}>
                                <div className="card-header bg-transparent border-0">
                                    <div className="shimmer-chart-title shimmer-wave"></div>
                                </div>
                                <div className="card-body">
                                    <div className="shimmer-chart shimmer-pie-chart shimmer-pie-animation">
                                        <div className="shimmer-pie-slice shimmer-pie-slice-1"></div>
                                        <div className="shimmer-pie-slice shimmer-pie-slice-2"></div>
                                        <div className="shimmer-pie-slice shimmer-pie-slice-3"></div>
                                        <div className="shimmer-pie-slice shimmer-pie-slice-4"></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-12 mb-4">
                            <div className="card border-0 shadow-sm shimmer-fade-in" style={{ animationDelay: '0.6s' }}>
                                <div className="card-header pb-0 bg-transparent border-0">
                                    <div className="shimmer-chart-title shimmer-wave"></div>
                                </div>
                                <div className="card-body">
                                    <div className="shimmer-chart shimmer-line-chart shimmer-chart-animation">
                                        <div className="shimmer-chart-lines">
                                            <div className="shimmer-line shimmer-line-1"></div>
                                            <div className="shimmer-line shimmer-line-2"></div>
                                            <div className="shimmer-line shimmer-line-3"></div>
                                        </div>
                                        <div className="shimmer-chart-dots">
                                            <div className="shimmer-dot shimmer-dot-1"></div>
                                            <div className="shimmer-dot shimmer-dot-2"></div>
                                            <div className="shimmer-dot shimmer-dot-3"></div>
                                            <div className="shimmer-dot shimmer-dot-4"></div>
                                            <div className="shimmer-dot shimmer-dot-5"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-12 pt-4">
                            <div className="card border-0 shadow-sm h-100 shimmer-fade-in" style={{ animationDelay: '0.8s' }}>
                                <div className="card-header bg-transparent border-0">
                                    <div className="shimmer-chart-title shimmer-wave"></div>
                                </div>
                                <div className="card-body">
                                    <div className="shimmer-chart shimmer-bar-chart shimmer-bar-animation">
                                        <div className="shimmer-bars">
                                            <div className="shimmer-bar shimmer-bar-1"></div>
                                            <div className="shimmer-bar shimmer-bar-2"></div>
                                            <div className="shimmer-bar shimmer-bar-3"></div>
                                            <div className="shimmer-bar shimmer-bar-4"></div>
                                            <div className="shimmer-bar shimmer-bar-5"></div>
                                            <div className="shimmer-bar shimmer-bar-6"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-xl-4">
                    <div className="row g-4">

                        <div className="col-12">
                            <div className="card border-0 shadow-sm shimmer-fade-in" style={{ animationDelay: '0.9s' }}>
                                <div className="card-header bg-transparent border-0">
                                    <div className="shimmer-chart-title shimmer-wave"></div>
                                </div>
                                <div className="card-body">
                                    <div className="shimmer-monitoring">
                                        {[...Array(4)].map((_, index) => (
                                            <div key={index} className="shimmer-monitoring-item shimmer-slide-in" style={{ animationDelay: `${1 + index * 0.1}s` }}>
                                                <div className="shimmer-monitoring-icon shimmer-pulse"></div>
                                                <div className="shimmer-monitoring-content">
                                                    <div className="shimmer-monitoring-label shimmer-wave"></div>
                                                    <div className="shimmer-monitoring-value shimmer-wave"></div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-12">
                            <div className="card border-0 shadow-sm shimmer-fade-in" style={{ animationDelay: '1.1s' }}>
                                <div className="card-header bg-transparent border-0">
                                    <div className="shimmer-chart-title shimmer-wave"></div>
                                </div>
                                <div className="card-body">
                                    <div className="shimmer-activity-feed">
                                        {[...Array(5)].map((_, index) => (
                                            <div key={index} className="shimmer-activity-item shimmer-slide-in" style={{ animationDelay: `${1.2 + index * 0.1}s` }}>
                                                <div className="shimmer-activity-avatar shimmer-pulse"></div>
                                                <div className="shimmer-activity-content">
                                                    <div className="shimmer-activity-text shimmer-wave"></div>
                                                    <div className="shimmer-activity-time shimmer-wave"></div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-12">
                            <div className="card border-0 shadow-sm shimmer-fade-in" style={{ animationDelay: '1.3s' }}>
                                <div className="card-header bg-transparent border-0">
                                    <div className="shimmer-chart-title shimmer-wave"></div>
                                </div>
                                <div className="card-body">
                                    <div className="shimmer-quick-actions">
                                        {[...Array(6)].map((_, index) => (
                                            <div key={index} className="shimmer-quick-action-item shimmer-bounce-in" style={{ animationDelay: `${1.4 + index * 0.05}s` }}>
                                                <div className="shimmer-quick-action-icon shimmer-pulse"></div>
                                                <div className="shimmer-quick-action-text shimmer-wave"></div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardShimmer;