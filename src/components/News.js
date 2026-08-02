import React, { Component } from "react";
import NewsItem from "./NewsItem";
import Spinner from "./Spinner";
import PropTypes from 'prop-types'
import InfiniteScroll from "react-infinite-scroll-component";



export class News extends Component {
  static defaultProps={
    country:"us",
    pageSize: 6,
    category:"general"
  }

  static propTypes={
    country: PropTypes.string,
    pageSize: PropTypes.number,
    category:PropTypes.string,
  }


  constructor(props) {
    super(props);
    console.log("hello ia m a  constructor from newscompinet");
    this.state = {
      articles: [],

      page: 1,
      loading: false,
    };
    document.title = `${this.props.category} - NewsMonkey`;
  }

  async componentDidMount() {
    this.updateNews();
  }

  async updateNews(props) {
    this.props.setPregress(10);
  this.setState({ loading: true });

  let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=dbe21877e7184a2b999d2161430efe3f&page=${this.state.page}&pageSize=${this.props.pageSize}`;

  let data = await fetch(url);
  this.props.setPregress(30);
  let parseData = await data.json();
  this.props.setPregress(50);

  this.setState({
    loading: false,
    articles: parseData.articles,
    totalArticles: parseData.totalResults,
  });
  this.props.setPregress(100);  
}

  handlePrevClick = async () => {
    // let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=dbe21877e7184a2b999d2161430efe3f&page=${this.state.page - 1}&pageSize=${this.props.pageSize}`;
    // this.setState({ loading: true });
    // let data = await fetch(url);
    // let parseData = await data.json();

    // this.setState({
    //   loading: false,
    //   page: this.state.page - 1,
    //   articles: parseData.articles,
    // });
    this.setState({ page: this.state.page - 1 });
    await this.updateNews();
  };

  handleNextClick = async () => {
    // if (
    //   this.state.page >=
    //   Math.ceil(this.state.totalArticles / this.props.pageSize)
    // ) {
    //   return;
    // }

    // this.setState({ loading: true });

    // let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=dbe21877e7184a2b999d2161430efe3f&page=${this.state.page + 1}&pageSize=${this.props.pageSize}`;

    // let data = await fetch(url);
    // let parseData = await data.json();

    // this.setState({
    //   page: this.state.page + 1,
    //   articles: parseData.articles,
    //   loading: false,
    // });
    this.setState({ page: this.state.page + 1 });
    await this.updateNews();
  };
  
  fetchMoreData = async () => {const nextPage = this.state.page + 1;
  this.setState({ loading: true });
      let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=dbe21877e7184a2b999d2161430efe3f&page=$${nextPage}&pageSize=${this.props.pageSize}`;
    let data = await fetch(url);
    let parseData = await data.json();
    if (parseData.status !== "ok") {
    console.log(parseData);
    this.setState({ loading: false });
    return;
  }
    console.log(parseData);
    this.setState({
      loading: false,
      page: nextPage,
      articles: this.state.articles.concat(parseData.articles)  ,
      totalArticles: parseData.totalResults,
    });
  };

  render() {
    console.log(
  "Page:",
  this.state.page,
  "Total:",
  this.state.totalArticles,
  "Max Page:",
  Math.ceil(this.state.totalArticles / this.props.pageSize)
);
    return (
      <div className="container my-3">
        <h1 className="text-center">NewsMonkey - Top Headlines</h1>
        {/* {this.state.loading && <Spinner />} */}
        <InfiniteScroll
          dataLength={this.state.articles.length}
          next={this.fetchMoreData}
hasMore={this.state.articles.length < this.state.totalArticles}          loader={<Spinner />}
   >
        <div className="row mx-8 my-3">
          {this.state.articles.map((element) => {
            return (
              <div className="col-md-4" key={element.url}>
                {" "}
                <NewsItem
                  title={element.title ? element.title.slice(0, 45) : ""}
                  description={
                    element.description ? element.description.slice(0, 88) : ""
                  }
                  imageUrl={element.urlToImage}
                  newsUrl={element.url}
                  author={element.author}
                  date={element.publishedAt}
                  source={element.source.name}
                />{" "}
              </div>
            );
          })}
        </div>
        </InfiniteScroll>
        <div className="container d-flex justify-content-between my-3">
          <button
            disabled={this.state.page <= 1}
            type="button"
            className="btn btn-outline-dark"
            onClick={this.handlePrevClick}
          >
            &larr; Previous
          </button>
          <button
            disabled={
              this.state.page >=
              Math.ceil(this.state.totalArticles / this.props.pageSize)
            }
            type="button"
            className="btn btn-outline-dark"
            onClick={this.handleNextClick}
          >
            Next &rarr;
          </button>
        </div>
      </div>
    );
  }
}

export default News;
