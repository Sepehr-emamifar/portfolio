import { serverQueryContent } from "#content/server";
import { siteMapStream, streamToPromise } from "sitemap";

export default defineEventHandler(async (event) => {
  return {
    message: "success",
  };
  //   const docs = await serverQueryContent(event).find();
  //   const sitemap = new siteMapStream({
  //     hostname: "http://localhost:3000",
  //   });
  //   for (const doc of docs) {
  //     sitemap.write({
  //       url: doc._path,
  //       changefreq: "monthly",
  //     });
  //   }
  //   sitemap.end();
  //   return streamToPromise(sitemap);
});
