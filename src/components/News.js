import React, { Component } from "react";
import NewsItem from "./NewsItem";
import Spinner from "./Spinner";
import PropTypes from 'prop-types'
import InfiniteScroll from "react-infinite-scroll-component";
import { useState, useEffect } from "react";



const News = (props) => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalArticles, setTotalArticles] = useState(0);
  // document.title = `${props.category} - NewsMonkey`;




  const updateNews = async () => {
    props.setPregress(10);
  setLoading(true);

  const url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=dbe21877e7184a2b999d2161430efe3f&page=${page}&pageSize=${props.pageSize}`;

  let data = await fetch(url);
  props.setPregress(30);
  let parseData = await data.json();
  props.setPregress(50);
  setArticles(parseData.articles);
  setTotalArticles(parseData.totalResults);
  setLoading(false);
  props.setPregress(70);
 
  props.setPregress(100);  
}

useEffect(() => {
  updateNews();
}, []);

const  handlePrevClick = async () => {
   
   
    setPage(page - 1);
    await updateNews();
  };

  const handleNextClick = async () => {
 
    setPage(page + 1);
    await updateNews();
  };
  
  const fetchMoreData = async () => {
  
  setPage(page + 1);
  setLoading(true);
      let url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=dbe21877e7184a2b999d2161430efe3f&page=$${page + 1}&pageSize=${props.pageSize}`;
    let data = await fetch(url);
    let parseData = await data.json();
    if (parseData.status !== "ok") {
    console.log(parseData);
    setLoading(false);
   
    return;
  }
  setLoading(false);
  setPage(page + 1);
  setArticles(articles.concat(parseData.articles));
  setTotalArticles(parseData.totalResults);
    
  };


    return (
      <div className="container my-3">
        <h1 className="text-center">NewsMonkey - Top Headlines</h1>
      
        <InfiniteScroll
        
          dataLength={articles.length}
          next={fetchMoreData}
hasMore={articles.length < totalArticles}          loader={<Spinner />}
   >
        <div className="row mx-8 my-3">
          {articles.map((element) => {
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
            disabled={page <= 1}
            type="button"
            className="btn btn-outline-dark"
            onClick={handlePrevClick}
          >
            &larr; Previous
          </button>
          <button
            disabled={
              page >=
              Math.ceil(totalArticles / props.pageSize)
            }
            type="button"
            className="btn btn-outline-dark"
            onClick={handleNextClick}
          >
            Next &rarr;
          </button>
        </div>
      </div>
    );
  }

News.defaultProps={
    country:"us",
    pageSize: 6,
    category:"general"
  }

  News.propTypes={
    country: PropTypes.string,
    pageSize: PropTypes.number,
    category:PropTypes.string,
  }

export default News;
