import axios from "./axios";

async function fetchAnimeDetails(animeId) {
  try {
    const query = `
      query ($id: Int) {
        Page(page: 1, perPage: 1) {
          media(id: $id, type: ANIME) {
            id
            title {
              romaji
              english
            }
            siteUrl
            isAdult
            description
            bannerImage
            coverImage {
              extraLarge
              large
              medium
            }
          }
        }
      }`;

    const variables = {
      id: animeId,
    };

    const result = await axios().post("/", { query, variables });
    // workaround due to anilist API's Media query not working properlyconsole.log(result.data.data.page.media);
    return result.data.data.Page.media[0];
  } catch (error) {
    alert(error.message);
  }
}

export default fetchAnimeDetails;
