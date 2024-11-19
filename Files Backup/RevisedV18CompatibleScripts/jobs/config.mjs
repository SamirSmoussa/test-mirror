export const cronExpressionNight= '30 23 * * *';
export const cronExpressionMorning= '0 11 * * *';
export const scheduled= true;    
export const timezone= "Asia/Riyadh";
    // taskInterval= 24 * 60 * 60 * 1000; // 24 hours in milliseconds

    //If sitemap is disabled; searchIndexing too will be disabled during server startup
    //If you try to run the searchIndexing when the sitemap is disabled;
    //it'll check for the previously stored sitemap url's; if it's not present it'll thrown an error

    //Sitemap Generation (At server startup)
export const sitemap= false;
    //Search Indexing (At server startup) 
export const searchIndexing= false