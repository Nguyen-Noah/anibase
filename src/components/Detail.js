import styled from "styled-components";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import fetchAnimeDetails from '../services/fetchAnimeDetails';

const Detail = (props) => {
  const { id } = useParams();
  const [detailData, setDetailData] = useState({});

  useEffect(() => {
    async function fetchData() {
      try {
        const animeData = await fetchAnimeDetails(id);
        setDetailData(animeData);
      } catch (error) {
        alert(error.message);
      }
    }

    fetchData();
  }, [id]);

  return (
    <Container>
      <Banner>
        {detailData.bannerImage && (
          <img src={detailData.bannerImage} alt={detailData.title.romaji} />
        )}
      </Banner>
    </Container>
  );
};


const Container = styled.div`
  position: relative;
  min-height: calc(100vh - 250px);
  overflow-x: hidden;
  display: block;
  top: 72px;
`;

const Banner = styled.div`
  z-index: -1;
  width: 100%;

  img {
    width: 100%;
    height: auto;
    transform-origin: top;
    
    @media (max-width: 1024px) {
      transform: scale(1.58);
    }

    @media (max-width: 768px) {
      transform: scale(2.08);
    }

    @media (max-width: 480px) {
      transform: scale(3.08);
    }
  }
`;

export default Detail;
