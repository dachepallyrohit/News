import React, { Component } from "react";
import NewsItem from "./NewsItem";
import Loading from "./loading";
import PropTypes from "prop-types";
import InfiniteScroll from "react-infinite-scroll-component";

export class News extends Component {
  static defaultProps = {
    country: "us",
    pageSize: 8,
    category: "general",
  };

  static propTypes = {
    country: PropTypes.string,
    pageSize: PropTypes.number,
    category: PropTypes.string,
  };
  constructor(props) {
    console.log("Hello I am constructor");
    super(props);

    // state initialiazation
    this.state = {
      articles: [],
      loading: false,
      page: 1, 
      totalResults : 0 
    };

    document.title = `${this.capitalizeFirstLetter(
      this.props.category
    )} - NewsRoom`;
  }

  capitalizeFirstLetter = (string) => {
    return string.charAt(0).toUpperCase() + string.slice(1);
  };

  async updateNews() {
    this.props.setProgress(10) ;
    this.setState({ loading: true });
    const url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=${this.props.apiKey}&page=${this.state.page}&pageSize=${this.props.pageSize}`;
    let data = await fetch(url);
    this.props.setProgress(30) ;
    let parsedData = await data.json();
    this.props.setProgress(70) ;
    this.setState({
      articles: parsedData.articles,
      totalResults: parsedData.totalResults,
      loading: false,
    });
    this.props.setProgress(100) ;
  }
  async componentDidMount() {
    console.log("Cdm");
    this.updateNews() ;
    // this.setState({ loading: true });
    // let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=092cd5573f3d4316a94ac7297aaebed0&page=1&pageSize=${this.props.pageSize}`;
    // let data = await fetch(url);
    // let parsedData = await data.json();

    // this.setState({
    //   articles: parsedData.articles,
    //   totalResults: parsedData.totalResults,
    //   loading: false,
    // });
  }

  handleNextClick = async () => {
    console.log("Next");
    // if(this.state.page < Math.ceil( this.state.totalResults / 20)) {
    //   this.setState({loading : true})
    //   let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=092cd5573f3d4316a94ac7297aaebed0&page=${this.state.page + 1}&pageSize=${this.props.pageSize}`
    //   let data = await fetch(url)
    //   let parsedData  = await data.json()

    //   this.setState({
    //     articles : parsedData.articles ,
    //     page : this.state.page + 1 ,
    //     loading : false
    //   })
    // }
    this.setState({ page: this.state.page + 1 });
    this.updateNews();
  };

  handlePrevClick = async () => {
    console.log("prev");
    // this.setState({loading : true})
    // console.log("Prev")
    // let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=092cd5573f3d4316a94ac7297aaebed0&page=${this.state.page - 1}&pageSize=${this.props.pageSize}`
    // let data = await fetch(url)
    // let parsedData  = await data.json()

    // this.setState({
    //   articles : parsedData.articles ,
    //   page : this.state.page - 1 ,
    //   loading : false
    // })
    this.setStete({ page: this.state.page - 1 });
  };


  fetchMoreData = async () => {
    this.setState({ page : this.state.page + 1 }) 
    this.setState({ loading: true });
    const url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=${this.props.apiKey}&page=${this.state.page}&pageSize=${this.props.pageSize}`;
    let data = await fetch(url);
    let parsedData = await data.json();

    this.setState({
      articles: this.state.articles.concat(parsedData.articles),
      totalResults: parsedData.totalResults,
      loading: false,
    });
  };

  render() {
    return (
      <>
        <h1 className="text-center news-page-title">
          NEWSROOM Top {this.capitalizeFirstLetter(this.props.category)}{" "}
          Headlines
        </h1>
        <p className="text-center news-subtitle">Live top headlines updated by category</p>
        <InfiniteScroll
          dataLength={this.state.articles.length}
          next={this.fetchMoreData}
          hasMore={true}
          loader={this.state.loading &&<Loading />}
        >

          <div className="container news-grid">
            <div className="row g-4">
              {this.state.articles.map((element) => {
                return (
                  <div className="col-md-3" key={element.url}>
                    <NewsItem
                      title={element.title ? element.title.slice(0, 45) : ""}
                      fullTitle={element.title ? element.title : ""}
                      desc={
                        element.description
                          ? element.description.slice(0, 88)
                          : ""
                      }
                      fullDesc={element.description ? element.description : ""}
                      fullContent={element.content ? element.content : ""}
                      imageUrl={
                        element.urlToImage
                          ? element.urlToImage
                          : "https://ichef.bbci.co.uk/ace/branded_sport/1200/cpsprodpb/eb7a/live/5c0f70d0-6139-11ee-ac8c-9d18dbc280ea.png"
                      }
                      newsUrl={element.url}
                      author={element.author}
                      date={element.publishedAt}
                      source={element.source.name}
                    />
                  </div>
                );
              })}
            </div>
          </div>
          
        </InfiniteScroll>
        
        {/* <div className="d-flex justify-content-between my-4">
          <button
            disabled={this.state.page <= 1}
            type="button"
            className="btn btn-dark"
            onClick={this.handlePrevClick}
          >
            &larr; Prev
          </button>
          <button
            disabled={
              this.state.page >
              Math.ceil(this.state.totalResults / this.props.pageSize)
            }
            type="button"
            className="btn btn-dark mx-3"
            onClick={this.handleNextClick}
          >
            Next &rarr;
          </button>
        </div> */}
      </>
    );
  }
}

export default News;
