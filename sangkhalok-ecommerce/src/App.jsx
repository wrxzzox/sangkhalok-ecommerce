import { useState } from 'react'
import './App.css'

const PRODUCTS = [
  {
    id: 1,
    name: "ชามสังคโลกลายปลาคู่สุโขทัย",
    category: "ภาชนะเซลาดอน",
    description: "ชามเคลือบเซลาดอนงานฝีมือประณีต โดดเด่นด้วยลายปลาคู่ใต้เคลือบตามแบบฉบับสุโขทัย สัญลักษณ์แห่งความอุดมสมบูรณ์และความเจริญรุ่งเรือง",
    fullDescription: "ปั้นขึ้นรูปด้วยมือโดยช่างฝีมือชั้นครูแห่งศรีสัชนาลัย สืบสานภูมิปัญญาเครื่องปั้นดินเผาเนื้อแกร่งสมัยสุโขทัยในพุทธศตวรรษที่ 19 วาดลายปลาคู่ด้วยสีน้ำดินแร่เหล็กธรรมชาติก่อนเคลือบด้วยน้ำเคลือบขี้เถ้าไม้โปร่งแสง และเผาที่อุณหภูมิ 1,280°C จนเกิดลวดลายรานอันเป็นเอกลักษณ์และสีเขียวหยกอันลุ่มลึก",
    price: 3500,
    image: "/sangkhalok_bowl_1779114178357.png",
    specs: {
      dimensions: "เส้นผ่านศูนย์กลาง 22 ซม. × สูง 8.5 ซม.",
      material: "ดินเผาเนื้อแกร่งสุโขทัยและเคลือบเซลาดอนขี้เถ้าไม้",
      origin: "ศรีสัชนาลัย สุโขทัย",
      craftsmanship: "ปั้นมือ 100% และเขียนลายใต้เคลือบด้วยมือ"
    },
    initialComments: [
      {
        id: 101,
        author: "คุณพิมพ์ชนก ว.",
        rating: 5,
        date: "12 ต.ค. 2569",
        text: "งานจริงสวยกว่าในรูปมากค่ะ เคลือบเซลาดอนเงางาม ลายปลาคู่คมชัด วางประดับโต๊ะอาหารแล้วดูหรูมาก แพ็กของมาแน่นหนาปลอดภัยดีมากค่ะ"
      },
      {
        id: 102,
        author: "คุณวรเมธ ก.",
        rating: 5,
        date: "5 ต.ค. 2569",
        text: "งานฝีมือประณีตมากครับ ลายรานบนผิวเคลือบเล่นแสงสวยมาก ให้ความรู้สึกถึงคุณค่าทางประวัติศาสตร์ คุ้มค่าทุกบาทจริงๆ"
      },
      {
        id: 103,
        author: "คุณณัฐพงศ์ ส.",
        rating: 4,
        date: "28 ก.ย. 2569",
        text: "เนื้อดินเผาหนาและมีน้ำหนักดีมาก ซื้อเป็นของขวัญให้ผู้ใหญ่ ท่านชอบมากครับ"
      }
    ]
  },
  {
    id: 2,
    name: "แจกันเซลาดอนทรงสูงลายกลีบบัว",
    category: "ของแต่งบ้านและงานศิลป์",
    description: "แจกันทรงสูงสง่างามพร้อมลายแกะสลักดอกไม้อันประณีต เคลือบเซลาดอนสีเขียวหยกเล่นแสงได้อย่างงดงาม เหมาะสำหรับวางประดับเป็นจุดเด่นของห้อง",
    fullDescription: "ได้รับแรงบันดาลใจจากภาชนะในราชสำนักอาณาจักรสุโขทัย แจกันทรงสูงชิ้นนี้แกะสลักลวดลายกลีบบัวและเครือเถาอย่างลึกคม เมื่อเคลือบเซลาดอนธรรมชาติไหลรวมตัวในร่องลายระหว่างการเผา จะเกิดมิติแสงเงาที่เปล่งประกายงดงามตามแสงในห้องของคุณ",
    price: 8900,
    image: "/sangkhalok_vase_1779114369931.png",
    specs: {
      dimensions: "เส้นผ่านศูนย์กลาง 16 ซม. × สูง 38 ซม.",
      material: "ดินแม่น้ำเนื้อละเอียดและเคลือบเซลาดอนสีเขียวหยก",
      origin: "เมืองเก่า สุโขทัย",
      craftsmanship: "แกะสลักลายกลีบบัวนูนด้วยมือและเผาในเตาแบบลดออกซิเจน"
    },
    initialComments: [
      {
        id: 201,
        author: "คุณกัญญาณัฐ พ.",
        rating: 5,
        date: "15 ต.ค. 2569",
        text: "ลายแกะสลักละเอียดปราณีตมากค่ะ สีเขียวหยกเวลาโดนแสงไฟในห้องรับแขกคือสวยสะกดตาจริงๆ คุ้มค่ามากค่ะ"
      },
      {
        id: 202,
        author: "คุณธนกฤต ร.",
        rating: 5,
        date: "2 ต.ค. 2569",
        text: "ทรงแจกันสง่างามมาก งานฝีมือระดับพิพิธภัณฑ์เลยครับ ตั้งโชว์ในออฟฟิศมีแต่คนทัก"
      }
    ]
  },
  {
    id: 3,
    name: "จานสังคโลกลายโบราณ",
    category: "จานสะสมและภาชนะตั้งโต๊ะ",
    description: "จานเสิร์ฟและจานตั้งโชว์ลวดลายสุโขทัยโบราณอันงดงาม เหมาะสำหรับจัดแสดงเป็นของสะสมหรือเพิ่มความสง่างามให้มื้ออาหารพิเศษ",
    fullDescription: "ออกแบบมาเพื่อทั้งการตั้งโชว์สะสมและการใช้งานบนโต๊ะอาหารอย่างมีระดับ จานขอบกว้างชิ้นนี้โดดเด่นด้วยลายเรขาคณิตล้อมกรอบลวดลายกลางจานที่เขียนด้วยพู่กันอย่างประณีต ผ่านกระบวนการเผาและพักเตาอย่างช้าๆ นาน 36 ชั่วโมง เพื่อความแข็งแกร่งทนทานควบคู่ความงดงามเหนือกาลเวลา",
    price: 2800,
    image: "/sangkhalok_plate.png",
    specs: {
      dimensions: "เส้นผ่านศูนย์กลาง 26 ซม. × สูง 4.2 ซม.",
      material: "ดินเผาเนื้อแกร่งงานช่างฝีมือและสีแร่ธรรมชาติ",
      origin: "ศรีสัชนาลัย สุโขทัย",
      craftsmanship: "เขียนลายสีน้ำเหล็กใต้เคลือบด้วยมือ"
    },
    initialComments: [
      {
        id: 301,
        author: "คุณอรอนงค์ จ.",
        rating: 5,
        date: "14 ต.ค. 2569",
        text: "ขนาดกำลังพอดีเลยค่ะ เอามาใส่ขาตั้งโชว์ในตู้กระจกสวยมาก ลายเส้นมีความคลาสสิกแบบงานปั้นมือแท้ๆ"
      },
      {
        id: 302,
        author: "คุณสุภัสสรา ช.",
        rating: 5,
        date: "29 ก.ย. 2569",
        text: "สั่งไป 2 ใบสำหรับจัดโต๊ะอาหารที่บ้าน ผิวเคลือบสวยมีมิติมากค่ะ ชอบมาก"
      }
    ]
  },
  {
    id: 4,
    name: "ลายเครือเถาและดอกไม้",
    category: "เครื่องสังคโลกมีฝาปิด",
    description: "เป็นเครื่องสังคโลกรูปทรงกลมรี มีฝาปิดทรงโดมและฐานกลม",
    fullDescription: "เป็นเครื่องสังคโลกรูปทรงกลมรี มีฝาปิดทรงโดมและฐานกลม โดดเด่นด้วยลวดลายเครือเถาและดอกไม้อันอ่อนช้อยที่เขียนด้วยมืออย่างประณีต สะท้อนเอกลักษณ์งานหัตถศิลป์ดั้งเดิมของสุโขทัย เหมาะสำหรับตั้งโชว์ประดับบ้านหรือเก็บสะสม",
    price: 1500,
    image: "/1.jpg",
    specs: {
      dimensions: "ทรงกลมรี มีฝาปิดทรงโดมและฐานกลม",
      material: "ดินเผาเนื้อแกร่งสังคโลกและน้ำเคลือบธรรมชาติ",
      origin: "ศรีสัชนาลัย สุโขทัย",
      craftsmanship: "ปั้นมือและเขียนลายเครือเถาและดอกไม้ใต้เคลือบ"
    },
    initialComments: [
      {
        id: 401,
        author: "คุณศิริพร ม.",
        rating: 5,
        date: "20 ต.ค. 2569",
        text: "ทรงกลมรีพร้อมฝาโดมน่ารักมากค่ะ ลายเครือเถาและดอกไม้เขียนละเอียดชัดเจน วางประดับตู้โชว์แล้วสวยมาก"
      }
    ]
  },
  {
    id: 5,
    name: "ลายก้านไม้เลื้อยและใบไม้",
    category: "คนโทและแจกันสังคโลก",
    description: "เป็นเครื่องสังคโลกทรงน้ำเต้าหรือทรงกลมรี คอยาวปากแคบและฐานกลม",
    fullDescription: "เป็นเครื่องสังคโลกทรงน้ำเต้าหรือทรงกลมรี คอยาวปากแคบและฐานกลม ตกแต่งด้วยลายก้านไม้เลื้อยและใบไม้ที่พลิ้วไหวเป็นธรรมชาติ ถ่ายทอดความงดงามของเครื่องถ้วยสังคโลกโบราณอย่างลงตัว",
    price: 1500,
    image: "/2.jpg",
    specs: {
      dimensions: "ทรงน้ำเต้า / ทรงกลมรี คอยาว ปากแคบ ฐานกลม",
      material: "ดินเผาเนื้อแกร่งสังคโลกและน้ำเคลือบธรรมชาติ",
      origin: "ศรีสัชนาลัย สุโขทัย",
      craftsmanship: "ปั้นมือและเขียนลายก้านไม้เลื้อยและใบไม้ใต้เคลือบ"
    },
    initialComments: [
      {
        id: 501,
        author: "คุณปฐมพงศ์ ล.",
        rating: 5,
        date: "22 ต.ค. 2569",
        text: "รูปทรงน้ำเต้าคอยาวได้สัดส่วนสวยมากครับ ลายก้านไม้เลื้อยดูอ่อนช้อยคลาสสิกมาก"
      }
    ]
  },
  {
    id: 6,
    name: "ลายปลา",
    category: "คนโทและแจกันสังคโลก",
    description: "เครื่องสังคโลกทรงน้ำเต้า หรือทรงกลมป้อมคอยาว ปากบานและมีฐานกลม",
    fullDescription: "เครื่องสังคโลกทรงน้ำเต้า หรือทรงกลมป้อมคอยาว ปากบานและมีฐานกลม โดดเด่นด้วยลวดลายปลาอันเป็นเอกลักษณ์ของเครื่องสังคโลกสุโขทัย สื่อถึงความอุดมสมบูรณ์และความเป็นสิริมงคล",
    price: 2500,
    image: "/3.jpg",
    specs: {
      dimensions: "ทรงน้ำเต้า / ทรงกลมป้อม คอยาว ปากบาน ฐานกลม",
      material: "ดินเผาเนื้อแกร่งสังคโลกและน้ำเคลือบธรรมชาติ",
      origin: "ศรีสัชนาลัย สุโขทัย",
      craftsmanship: "ปั้นมือและเขียนลายปลาใต้เคลือบ"
    },
    initialComments: [
      {
        id: 601,
        author: "คุณชญานิศ บ.",
        rating: 5,
        date: "25 ต.ค. 2569",
        text: "ลายปลาสวยคมชัดมากค่ะ ทรงคอยาวปากบานตั้งโชว์แล้วโดดเด่นสุดๆ"
      }
    ]
  },
  {
    id: 7,
    name: "ลายปลาตัวเดียวมีลายพืชน้ำและลายดอกไม้ประกอบ",
    category: "หม้อสังคโลกมีฝาปิด",
    description: "มีรูปทรงหม้อกลมป้อม มีฝาปิดทรงโดมและมีหูจับ 2 ข้าง และฐานกลมเตี้ย",
    fullDescription: "เครื่องสังคโลกรูปทรงหม้อกลมป้อม มีฝาปิดทรงโดมและมีหูจับ 2 ข้าง พร้อมฐานกลมเตี้ย ประดับลวดลายปลาตัวเดียวเคียงคู่กับลายพืชน้ำและลายดอกไม้ประกอบอย่างวิจิตรบรรจง แสดงถึงความประณีตของช่างฝีมือสุโขทัย",
    price: 2500,
    image: "/4.jpg",
    specs: {
      dimensions: "ทรงหม้อกลมป้อม ฝาปิดทรงโดม หูจับ 2 ข้าง ฐานกลมเตี้ย",
      material: "ดินเผาเนื้อแกร่งสังคโลกและน้ำเคลือบธรรมชาติ",
      origin: "ศรีสัชนาลัย สุโขทัย",
      craftsmanship: "ปั้นมือและเขียนลายปลา พืชน้ำ และดอกไม้ใต้เคลือบ"
    },
    initialComments: [
      {
        id: 701,
        author: "คุณเกรียงไกร น.",
        rating: 5,
        date: "27 ต.ค. 2569",
        text: "รายละเอียดหูจับ 2 ข้างกับฝาทรงโดมทำออกมาได้ประณีตมากครับ ลายปลาและพืชน้ำสวยมีชีวิตชีวา"
      }
    ]
  },
  {
    id: 8,
    name: "จานลายปลาตัวเดียว ที่ประกอบด้วยพืชน้ำ",
    category: "จานสะสมและภาชนะตั้งโต๊ะ",
    description: "รูปทรงจานกลมปากกว้าง ก้นแบนและมีลักษณะตื้น",
    fullDescription: "จานสังคโลกรูปทรงกลมปากกว้าง ก้นแบนและมีลักษณะตื้น โดดเด่นด้วยลวดลายปลาตัวเดียวที่ประกอบด้วยพืชน้ำเขียนลายอย่างประณีต เหมาะสำหรับจัดแสดงเป็นของสะสมหรือใช้ประดับตกแต่งบ้าน",
    price: 1000,
    image: "/5.jpg",
    specs: {
      dimensions: "จานกลมปากกว้าง ก้นแบน ลักษณะตื้น",
      material: "ดินเผาเนื้อแกร่งสังคโลกและน้ำเคลือบธรรมชาติ",
      origin: "ศรีสัชนาลัย สุโขทัย",
      craftsmanship: "ปั้นมือและเขียนลายปลาและพืชน้ำใต้เคลือบ"
    },
    initialComments: [
      {
        id: 801,
        author: "คุณมนัสนันท์ ต.",
        rating: 5,
        date: "29 ต.ค. 2569",
        text: "ราคาน่ารักมากค่ะ งานจริงสวยเกินราคา ลายปลากับพืชน้ำดูคลาสสิกมาก"
      }
    ]
  }
];

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [checkoutStatus, setCheckoutStatus] = useState(null); // null, 'processing', 'success'
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [detailQty, setDetailQty] = useState(1);

  // Comments state keyed by product ID
  const [commentsByProduct, setCommentsByProduct] = useState(() => {
    const initial = {};
    PRODUCTS.forEach(p => {
      initial[p.id] = p.initialComments;
    });
    return initial;
  });
  const [newCommentAuthor, setNewCommentAuthor] = useState('');
  const [newCommentText, setNewCommentText] = useState('');
  const [newCommentRating, setNewCommentRating] = useState(5);

  const addToCart = (product, qty = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + qty } : item);
      }
      return [...prev, { ...product, quantity: qty }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQ = item.quantity + delta;
        return { ...item, quantity: newQ > 0 ? newQ : 1 };
      }
      return item;
    }));
  };

  const openProductDetail = (product) => {
    setSelectedProduct(product);
    setDetailQty(1);
    setNewCommentAuthor('');
    setNewCommentText('');
    setNewCommentRating(5);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeProductDetail = () => {
    setSelectedProduct(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!selectedProduct || !newCommentText.trim()) return;

    const newEntry = {
      id: Date.now(),
      author: newCommentAuthor.trim() || 'ผู้เยี่ยมชม',
      rating: newCommentRating,
      date: 'เมื่อสักครู่',
      text: newCommentText.trim()
    };

    setCommentsByProduct(prev => ({
      ...prev,
      [selectedProduct.id]: [newEntry, ...(prev[selectedProduct.id] || [])]
    }));

    setNewCommentAuthor('');
    setNewCommentText('');
    setNewCommentRating(5);
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    setCheckoutStatus('processing');
    setTimeout(() => {
      setCheckoutStatus('success');
      setCart([]);
      setTimeout(() => {
        setCheckoutStatus(null);
        setIsCartOpen(false);
      }, 3000);
    }, 1500);
  };

  const currentComments = selectedProduct ? (commentsByProduct[selectedProduct.id] || []) : [];
  const averageRating = currentComments.length > 0
    ? (currentComments.reduce((sum, c) => sum + c.rating, 0) / currentComments.length).toFixed(1)
    : '5.0';

  return (
    <div className="app-container">
      {/* Navigation */}
      <nav className="glass navbar">
        <div className="logo" onClick={closeProductDetail} style={{ cursor: 'pointer' }}>
          <h1>สังคโลก <span>สุโขทัย</span></h1>
        </div>
        <button className="cart-btn" onClick={() => setIsCartOpen(true)}>
          ตะกร้า ({cart.reduce((sum, item) => sum + item.quantity, 0)})
        </button>
      </nav>

      {selectedProduct ? (
        /* Product Detail Page */
        <main className="product-detail-page fade-in-up">
          <div className="detail-top-bar">
            <button className="back-btn" onClick={closeProductDetail}>
              ← กลับไปหน้ารวมสินค้า
            </button>
          </div>

          <section className="glass detail-main-card">
            <div className="detail-image-wrapper">
              <img src={selectedProduct.image} alt={selectedProduct.name} />
            </div>

            <div className="detail-content">
              <span className="detail-category">{selectedProduct.category}</span>
              <h2>{selectedProduct.name}</h2>

              <div className="detail-rating-row">
                <span className="stars">{'★'.repeat(Math.round(Number(averageRating)))}</span>
                <span className="rating-score">{averageRating}</span>
                <span className="rating-count">({currentComments.length} รีวิว)</span>
              </div>

              <div className="detail-price">฿{selectedProduct.price.toLocaleString()}</div>

              <p className="detail-description">{selectedProduct.fullDescription}</p>

              <div className="detail-specs">
                <h4>งานฝีมือและข้อมูลจำเพาะ</h4>
                <div className="specs-grid">
                  <div className="spec-item">
                    <span className="spec-label">ขนาด / รูปทรง</span>
                    <span className="spec-value">{selectedProduct.specs.dimensions}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">แหล่งผลิต</span>
                    <span className="spec-value">{selectedProduct.specs.origin}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">วัสดุ</span>
                    <span className="spec-value">{selectedProduct.specs.material}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">เทคนิคการผลิต</span>
                    <span className="spec-value">{selectedProduct.specs.craftsmanship}</span>
                  </div>
                </div>
              </div>

              <div className="detail-actions">
                <div className="detail-qty">
                  <button onClick={() => setDetailQty(q => Math.max(1, q - 1))}>−</button>
                  <span>{detailQty}</span>
                  <button onClick={() => setDetailQty(q => q + 1)}>+</button>
                </div>
                <button
                  className="btn-primary detail-add-btn"
                  onClick={() => addToCart(selectedProduct, detailQty)}
                >
                  เพิ่มลงตะกร้า • ฿{(selectedProduct.price * detailQty).toLocaleString()}
                </button>
              </div>
            </div>
          </section>

          {/* Comments / Reviews Section */}
          <section className="comments-section">
            <div className="comments-header">
              <div>
                <h3>รีวิวและความคิดเห็นจากลูกค้า</h3>
                <p className="comments-subtitle">ความคิดเห็นและรีวิวจากผู้สะสมงานสังคโลก ({currentComments.length})</p>
              </div>
              <div className="comments-summary-badge">
                <span className="big-star">★</span>
                <strong>{averageRating}</strong>
                <span>/ 5.0</span>
              </div>
            </div>

            {/* Write a Comment Form */}
            <form className="glass comment-form" onSubmit={handleAddComment}>
              <h4>เขียนความคิดเห็น</h4>
              <div className="comment-form-top">
                <input
                  type="text"
                  placeholder="ชื่อของคุณ"
                  value={newCommentAuthor}
                  onChange={e => setNewCommentAuthor(e.target.value)}
                  className="comment-input"
                />
                <div className="rating-select">
                  <span>คะแนน:</span>
                  {[1, 2, 3, 4, 5].map(star => (
                    <button
                      type="button"
                      key={star}
                      className={`star-btn ${star <= newCommentRating ? 'active' : ''}`}
                      onClick={() => setNewCommentRating(star)}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>
              <textarea
                rows="3"
                placeholder="เขียนความคิดเห็นเกี่ยวกับสินค้าชิ้นนี้..."
                value={newCommentText}
                onChange={e => setNewCommentText(e.target.value)}
                className="comment-textarea"
                required
              ></textarea>
              <div className="comment-form-footer">
                <button type="submit" className="btn-outline submit-comment-btn">
                  ส่งความคิดเห็น
                </button>
              </div>
            </form>

            {/* Comments List */}
            <div className="comments-list">
              {currentComments.map(comment => (
                <div key={comment.id} className="glass comment-card">
                  <div className="comment-card-header">
                    <div className="comment-user">
                      <div className="comment-avatar">
                        {comment.author.replace('คุณ', '').trim().charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h5>{comment.author}</h5>
                        <span className="comment-date">{comment.date}</span>
                      </div>
                    </div>
                    <div className="comment-stars" aria-label={`${comment.rating} จาก 5 ดาว`}>
                      {'★'.repeat(comment.rating)}
                      <span className="muted-stars">{'★'.repeat(5 - comment.rating)}</span>
                    </div>
                  </div>
                  <p className="comment-body">{comment.text}</p>
                </div>
              ))}
            </div>
          </section>
        </main>
      ) : (
        <>
          {/* Hero Section */}
          <header className="hero">
            <div className="hero-bg" style={{ backgroundImage: `url('/sangkhalok_hero_1779114127450.png')` }}>
              <div className="overlay"></div>
            </div>
            <div className="hero-content">
              <h2 className="fade-in-up">มรดกแห่งสุโขทัย</h2>
              <p className="fade-in-up delay-1">สัมผัสเครื่องปั้นดินเผาสังคโลกเคลือบเซลาดอนงานฝีมือระดับพรีเมียม ที่สืบสานศิลปะไทยมากว่าหลายศตวรรษ</p>
              <button className="btn-primary fade-in-up delay-2" onClick={() => document.getElementById('products').scrollIntoView({ behavior: 'smooth' })}>
                ชมคอลเลกชันสินค้า
              </button>
            </div>
          </header>

          {/* Product Grid */}
          <main id="products" className="products-section">
            <div className="section-header">
              <h2>ผลงานหัตถศิลป์คัดสรร</h2>
              <div className="divider"></div>
            </div>
            <div className="grid">
              {PRODUCTS.map(product => (
                <div
                  key={product.id}
                  className="glass product-card clickable-card"
                  onClick={() => openProductDetail(product)}
                >
                  <div className="img-container">
                    <img src={product.image} alt={product.name} />
                    <span className="view-detail-hint">ดูรายละเอียด →</span>
                  </div>
                  <div className="product-info">
                    <h3>{product.name}</h3>
                    <p className="desc">{product.description}</p>
                    <div className="price-row">
                      <span className="price">฿{product.price.toLocaleString()}</span>
                      <button
                        className="btn-outline"
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart(product);
                        }}
                      >
                        เพิ่มลงตะกร้า
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </main>
        </>
      )}

      {/* Footer */}
      <footer className="glass footer">
        <p>© 2026 สังคโลกสุโขทัย สงวนลิขสิทธิ์</p>
      </footer>

      {/* Floating Mobile Cart Bar (Visible only on mobile when cart has items) */}
      {cart.length > 0 && !isCartOpen && (
        <div className="mobile-cart-bar glass" onClick={() => setIsCartOpen(true)}>
          <div className="mobile-cart-info">
            <span className="mobile-cart-badge">{cart.reduce((sum, item) => sum + item.quantity, 0)}</span>
            <span className="mobile-cart-text">ดูตะกร้าสินค้า</span>
          </div>
          <span className="mobile-cart-total">฿{cartTotal.toLocaleString()} →</span>
        </div>
      )}

      {/* Cart Drawer */}
      <div className={`cart-overlay ${isCartOpen ? 'open' : ''}`} onClick={() => setIsCartOpen(false)}></div>
      <div className={`glass cart-drawer ${isCartOpen ? 'open' : ''}`}>
        <div className="drawer-handle" onClick={() => setIsCartOpen(false)}></div>
        <div className="cart-header">
          <h2>ตะกร้าสินค้าของคุณ</h2>
          <button className="close-btn" onClick={() => setIsCartOpen(false)}>×</button>
        </div>

        <div className="cart-body">
          {checkoutStatus === 'success' ? (
            <div className="success-message">
              <div className="check-circle">✓</div>
              <h3>สั่งซื้อสินค้าสำเร็จ!</h3>
              <p>ขอบคุณที่ร่วมสืบสานมรดกภูมิปัญญาไทย</p>
            </div>
          ) : cart.length === 0 ? (
            <div className="empty-cart">
              <p>ยังไม่มีสินค้าในตะกร้า</p>
            </div>
          ) : (
            <div className="cart-items">
              {cart.map(item => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} />
                  <div className="item-details">
                    <h4>{item.name}</h4>
                    <p className="item-price">฿{item.price.toLocaleString()}</p>
                    <div className="qty-controls">
                      <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                    </div>
                  </div>
                  <button className="remove-btn" onClick={() => removeFromCart(item.id)}>×</button>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && checkoutStatus !== 'success' && (
          <div className="cart-footer">
            <div className="total-row">
              <span>ยอดรวมทั้งหมด</span>
              <span className="total-price">฿{cartTotal.toLocaleString()}</span>
            </div>
            <button
              className={`btn-primary checkout-btn ${checkoutStatus === 'processing' ? 'processing' : ''}`}
              onClick={handleCheckout}
              disabled={checkoutStatus === 'processing'}
            >
              {checkoutStatus === 'processing' ? 'กำลังดำเนินการ...' : 'ชำระเงิน'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
