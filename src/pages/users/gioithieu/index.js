import { useEffect } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import { OPEN_WEDDING_CONSULTATION } from "component/chatbot";
import { ROUTERS } from "utils/router";
import gatePhoto from "assets/users/images/about/cong-cuoi-rong-phung.jpg";
import weddingTraysPhoto from "assets/users/images/about/mam-qua-cuoi-hoi.jpg";
import ceremonyPhoto from "assets/users/images/hero/a7.jpg";
import "./style.scss";

const catalogPath = ROUTERS.USER.ProductsPage;
const services = [
  {
    title: "Trang trí gia tiên",
    category: "Trang trí gia tiên",
    image: "/images/wedding-samples/1-1.jpg",
    alt: "Bàn lễ gia tiên với rèm đỏ, hoa và ghế đồng bộ",
    description: "Phối bàn lễ, phông và hoa theo không gian gia đình.",
  },
  {
    title: "Cổng cưới",
    category: "Cổng hoa cưới",
    image: gatePhoto,
    alt: "Cổng cưới có rồng vàng, phượng vàng và hoa đỏ",
    description: "Chọn kiểu cổng và hoa phù hợp với lối đón khách.",
  },
  {
    title: "Mâm quả cưới hỏi",
    category: "Mâm quả cưới hỏi",
    image: weddingTraysPhoto,
    alt: "Bộ mâm quả cưới bày cạnh nhau trước phông đỏ",
    description: "Chuẩn bị lễ vật và bày mâm quả theo phong tục hai bên.",
  },
];

function requestConsultation(event) {
  window.dispatchEvent(new CustomEvent(OPEN_WEDDING_CONSULTATION, {
    detail: event.currentTarget,
  }));
}

export default function NgocThienWedding() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="nt-about">
      <section className="nt-about__shell nt-about__hero" aria-labelledby="nt-about-title">
        <div className="nt-about__intro">
          <h1 id="nt-about-title"><span>Ngọc Thiện</span> <span>Wedding</span></h1>
          <p>
            Ngọc Thiện Wedding cùng bạn chuẩn bị lễ cưới, từ bàn gia tiên, mâm quả đến cổng cưới,
            theo không gian và phong tục của hai gia đình.
          </p>
          <div className="nt-about__actions">
            <Link className="nt-about__button nt-about__button--primary" to={catalogPath}>
              Khám phá dịch vụ
            </Link>
            <button className="nt-about__button nt-about__button--outline" type="button" aria-haspopup="dialog" onClick={requestConsultation}>
              Liên hệ tư vấn
            </button>
          </div>
        </div>
        <div className="nt-about__hero-photo">
          <img
            src={gatePhoto}
            alt="Toàn cảnh cổng cưới đỏ vàng với trụ rồng bên trái và trụ phượng bên phải"
            width="1536"
            height="1024"
            fetchpriority="high"
          />
        </div>
      </section>

      <section className="nt-about__story" aria-labelledby="nt-about-story">
        <div className="nt-about__shell nt-about__story-layout">
          <img
            className="nt-about__story-photo"
            src={ceremonyPhoto}
            alt="Không gian lễ gia tiên tông đỏ với bàn lễ, hoa và khăn trải bàn trắng"
            width="651"
            height="486"
            loading="lazy"
            decoding="async"
          />
          <div className="nt-about__story-copy">
            <h2 id="nt-about-story">Câu chuyện Ngọc Thiện</h2>
            <p>
              Có gia đình thích sắc đỏ truyền thống, có gia đình muốn gian lễ nhẹ nhàng hơn.
              Chúng tôi bắt đầu bằng việc lắng nghe màu sắc bạn yêu thích và cách hai nhà muốn tổ chức buổi lễ.
            </p>
            <p>
              Từ vị trí bàn gia tiên đến cách bày mâm quả, Ngọc Thiện cùng bạn chọn từng hạng mục
              để vừa với không gian và thuận tiện cho các nghi thức.
            </p>
          </div>
        </div>
      </section>

      <section className="nt-about__shell nt-about__services" aria-labelledby="nt-about-services">
        <h2 id="nt-about-services">Dịch vụ cưới hỏi</h2>
        <ul className="nt-about__service-list">
          {services.map((service) => (
            <li key={service.category}>
              <Link
                className="nt-about__service"
                to={{ pathname: catalogPath, search: `?${new URLSearchParams({ category: service.category })}` }}
                aria-label={service.title}
              >
                <img src={service.image} alt={service.alt} loading="lazy" decoding="async" />
                <div className="nt-about__service-copy">
                  <h3>{service.title}<FiArrowUpRight aria-hidden="true" /></h3>
                  <p>{service.description}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="nt-about__contact" aria-labelledby="nt-about-contact">
        <div className="nt-about__shell nt-about__contact-layout">
          <div>
            <h2 id="nt-about-contact">Cùng chuẩn bị cho ngày cưới của bạn</h2>
            <p>Gửi cho Ngọc Thiện ngày tổ chức, địa điểm và hạng mục bạn quan tâm để được tư vấn.</p>
          </div>
          <button className="nt-about__button nt-about__button--cream" type="button" aria-haspopup="dialog" onClick={requestConsultation}>
            Liên hệ tư vấn
          </button>
        </div>
      </section>
    </div>
  );
}
