import { Container, Header, TestimonyCard } from '@venus-funeral/ui'
import styled from 'styled-components'
import { Swiper, SwiperSlide } from 'swiper/react'
import { EffectCoverflow } from 'swiper'
import { attributes } from '../../../content/testimonies.md'
import FeatureRow from './preplanning/shared/FeatureRow'

const { testimonies } = attributes

const FEATURED = [
  {
    name: '李小姐',
    kicker: '客戶見證',
    imageSrc:
      'https://res.cloudinary.com/djblau8at/image/upload/v1654466811/pexels-rodnae-productions-8710814_fsgf7t.jpg',
    imageAlt: '家屬見證殯儀安排',
    imageSide: 'left' as const,
    content:
      '爸爸突然離世，全家人都亂晒籠，幸好有旻灝團隊由頭帶到尾。從醫院接送遺體、挑選棺木、到整個儀式流程同後續骨灰安置，每一步都解釋得清清楚楚，仲幫我哋同親戚協調時間，避免好多爭拗。真係專業又貼心，謝謝你哋令爸爸走得體面！',
  },
  {
    name: '趙太太',
    kicker: '客戶見證',
    imageSrc:
      'https://res.cloudinary.com/djblau8at/image/upload/v1654467098/pexels-torsten-kellermann-955656_yisnwi.jpg',
    imageAlt: '海葬與自然送別',
    imageSide: 'right' as const,
    content:
      '婆婆臨終前指定要海葬，家人一開始好徬徨。團隊由申請海葬、準備儀式、到海上撒灰全程陪同，仲安排咗攝影師記錄每一刻。回程後仲送咗精美相冊同紀念證書俾我哋。完成晒婆婆心願，專業又溫暖，多謝旻灝！',
  },
]

const Wrapper = styled.div<{ slideCount: number }>`
  background: ${({ theme }) => theme.colors.lightgold};
  width: 100%;
  padding: 40px 0;

  .swiper {
    width: 100%;
    padding-top: 50px;
    padding-bottom: 50px;
  }

  .swiper-slide {
    background-position: center;
    background-size: cover;
    width: 360px;
    height: 550px;
    filter: blur(1px);
    background: #f5dcbf;
    border-radius: 12px;
  }

  .swiper-slide-active {
    filter: blur(0px);
    background: #fff;
  }

  .swiper-slide-shadow-left,
  .swiper-slide-shadow-right {
    background-image: none !important;
  }

  ${({ theme }) => theme.breakPoints.tablet} {
    .swiper-slide {
      width: 600px;
      height: 400px;
    }
  }
`

const FeaturedWrap = styled.div`
  margin: 8px 0 24px;

  article {
    background: #fffdf8;
    margin-bottom: 28px;
  }

  article:last-of-type {
    margin-bottom: 8px;
  }
`

const TestimonySlides: React.FC = () => {
  return (
    <Wrapper slideCount={testimonies && testimonies.length}>
      <Container>
        <Header component="h2" whiteColor disableUnderline>
          客戶見證
        </Header>
        <FeaturedWrap>
          {FEATURED.map((item) => (
            <FeatureRow
              key={item.name}
              kicker={item.kicker}
              title={item.name}
              body={item.content}
              imageSrc={item.imageSrc}
              imageAlt={item.imageAlt}
              imageSide={item.imageSide}
            />
          ))}
        </FeaturedWrap>
      </Container>
      <Swiper
        effect={'coverflow'}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={'auto'}
        coverflowEffect={{
          rotate: 0,
          stretch: 0,
          depth: 100,
          modifier: 2,
          slideShadows: true,
        }}
        modules={[EffectCoverflow]}
        className="mySwiper"
      >
        {testimonies &&
          testimonies.map((it, idx) => (
            <SwiperSlide key={idx}>
              <TestimonyCard {...it} />
            </SwiperSlide>
          ))}
      </Swiper>
    </Wrapper>
  )
}

export default TestimonySlides
