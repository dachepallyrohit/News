import React, { Component } from 'react'  

export class NewsItem extends Component {
  constructor(props) {
    super(props);
    this.state = {
      aiSummary: "",
      loadingSummary: false,
      summaryError: "",
    };
  }

  getSummary = async () => {
    this.setState({ loadingSummary: true, summaryError: "" });

    try {
      const response = await fetch("/api/summarize", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: this.props.fullTitle,
          description: this.props.fullDesc,
          content: this.props.fullContent,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate summary");
      }

      this.setState({ aiSummary: data.summary || "Not enough content." });
    } catch (error) {
      this.setState({ summaryError: error.message || "Something went wrong." });
    } finally {
      this.setState({ loadingSummary: false });
    }
  };

  render() {
    let {title , desc , imageUrl , newsUrl , author , date , source } = this.props ;
    return (
      <div className = "my-4">
        <div className ="card news-card">
          <span className="position-absolute top-0 translate-middle badge rounded-pill source-badge">{source}<span className="visually-hidden">source</span></span>
          <img src={imageUrl} className ="card-img-top" alt="..."/>
          <div className ="card-body">
            <h5 className ="card-title">{title} </h5>
            <p className ="card-text">{desc}..</p>
            <p className="card-text"><small className="text-body-secondary">{ author ? author : "Unknown" } on {date ? new Date(date).toGMTString() : "Unknown"} </small></p>
            <button
              type="button"
              className="btn btn-sm btn-outline-dark ai-summary-btn"
              onClick={this.getSummary}
              disabled={this.state.loadingSummary}
            >
              {this.state.loadingSummary ? "Generating..." : "AI Summary"}
            </button>
            {this.state.summaryError && (
              <p className="ai-summary-error mb-2">{this.state.summaryError}</p>
            )}
            {this.state.aiSummary && (
              <div className="ai-summary-box">
                <h6>AI Summary</h6>
                <p className="mb-0">{this.state.aiSummary}</p>
              </div>
            )}
            <a href= {newsUrl} target="_blank" rel="noreferrer" className="btn btn-sm btn-dark">Read More</a> 
          </div>
      </div>
      </div>  
    )
  }
}

export default NewsItem
