import React, { Component } from 'react';

export class PortfolioSite extends Component {
    constructor() {
        super();
        this.home_url = 'https://www.niteshraya.com.np';
        this.state = {
            url: 'https://www.niteshraya.com.np',
            display_url: "https://www.niteshraya.com.np",
        }
    }

    componentDidMount() {
        let lastVisitedUrl = localStorage.getItem("portfolio-site-url");
        let lastDisplayedUrl = localStorage.getItem("portfolio-site-display-url");
        if (lastVisitedUrl !== null && lastVisitedUrl !== undefined) {
            this.setState({ url: lastVisitedUrl, display_url: lastDisplayedUrl }, this.refreshPortfolioSite);
        }
    }

    storeVisitedUrl = (url, display_url) => {
        localStorage.setItem("portfolio-site-url", url);
        localStorage.setItem("portfolio-site-display-url", display_url);
    }

    refreshChrome = () => {
        document.getElementById("portfolio-site-screen").src += '';
    }

    goToHome = () => {
        this.setState({ url: this.home_url, display_url: "https://www.niteshraya.com.np" });
        this.refreshChrome();
    }

    checkKey = (e) => {
        if (e.key === "Enter") {
            let url = e.target.value;
            let display_url = "";

            url = url.trim();
            if (url.length === 0) return;

            if (url.indexOf("http://") !== 0 && url.indexOf("https://") !== 0) {
                url = "https://" + url;
            }

            url = encodeURI(url);
            display_url = url;
            if (url.includes("niteshraya.com.np")) { // 😅
                url = 'https://www.niteshraya.com.np';
                display_url = "https://www.niteshraya.com.np";
            }
            this.setState({ url, display_url: url });
            this.storeVisitedUrl(url, display_url);
            document.getElementById("chrome-url-bar").blur();
        }
    }

    handleDisplayUrl = (e) => {
        this.setState({ display_url: e.target.value });
    }

    displayUrlBar = () => {
        return (
            <div className="w-full pt-0.5 pb-1 flex justify-start items-center text-gray-800 text-sm border-b border-gray-200">
                <div onClick={this.refreshChrome} className=" ml-2 mr-1 flex justify-center items-center rounded-full bg-gray-800 bg-opacity-0 hover:bg-opacity-10">
                    <img className="w-5" style={{ filter: 'invert(1)' }} src="./themes/Yaru/status/chrome_refresh.svg" alt="Nitesh Refresh" />
                </div>
                <div onClick={this.goToHome} className=" mr-2 ml-1 flex justify-center items-center rounded-full bg-gray-800 bg-opacity-0 hover:bg-opacity-10">
                    <img className="w-5" style={{ filter: 'invert(1)' }} src="./themes/Yaru/status/chrome_home.svg" alt="Ubuntu Chrome Home" />
                </div>
                <input onKeyDown={this.checkKey} onChange={this.handleDisplayUrl} value={this.state.display_url} id="chrome-url-bar" className="outline-none bg-white rounded-full pl-3 py-0.5 mr-3 w-5/6 text-gray-800 focus:text-gray-900 border border-gray-300" type="url" spellCheck={false} autoComplete="off" />
            </div>
        );
    }

    render() {
        return (
            <div className="h-full w-full flex flex-col bg-white">
                {this.displayUrlBar()}
                <iframe src={this.state.url} className="flex-grow" id="chrome-screen" frameBorder="0" title="Ubuntu Chrome Url"></iframe>
            </div>
        )
    }
}

export default PortfolioSite

export const displayPortfolioSite = () => {
    return <PortfolioSite> </PortfolioSite>;
}
