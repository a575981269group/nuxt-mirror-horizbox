/* ============================================================
   horizbox — app.js
   双语切换（无刷新） · 实时报价器 · 滚动动效 · 互动组件
   ============================================================ */
'use strict';

/* ---------------- i18n dictionary ---------------- */
const I18N = {
  en: {
    'nav.home':'Home','nav.products':'Products','nav.gallery':'Gallery','nav.capabilities':'Capabilities','nav.factory':'Our Factory','nav.blog':'Blog','nav.process':'Process',
    'nav.quote':'Request a Quote','nav.estimator':'Box Configurator','nav.configurator':'Box Configurator','nav.faq':'FAQ','nav.contact':'Contact','nav.cta':'Get a Quote',
    'mb.wa':'WhatsApp',
    'hero.wa':'Prefer to chat? Message us on WhatsApp →',
    'pc.wa':'Ask on WhatsApp',
    'wa.quote':'Send this quote on WhatsApp',
    'wa.ask':'Ask about this on WhatsApp',
    'wa.cta':'Chat on WhatsApp',
    'wa.title':'Chat with us on WhatsApp',
    'wa.sub':'Reply in a few hours · Mon–Sat 9:00–21:00',
    'wa.start':'Start chat',
    'wa.hours':'Typical reply within a few hours · Mon–Sat 9:00–21:00 (GMT+8)',
    'wa.product':"Hi horizbox — I'm interested in {p}. Could you send specs and a quote?",
    'wa.general':"Hi horizbox — I'd like a quote for custom packaging boxes. Here are my requirements:",
    'hero.badge':'Factory-direct since 2011 · Guangzhou, China',
    'hero.title':'Custom packaging that <em style="font-style:normal;color:#FF7A45">sells</em> your brand.',
    'hero.sub':"Mailer boxes, rigid boxes, folding cartons and corrugated shippers — engineered for US brands. Offset quality, factory-direct supply, and a firm quote back within 24 hours.",
    'hero.cta1':'Request a Quote','hero.cta2':'Explore Products','hero.cta3':'Free Box Configurator',
    'hero.note':'Free dieline design · Free stock samples · MOQ from 100 pcs',
    'trust.text':'TRUSTED BY E-COMMERCE, BEAUTY & FOOD BRANDS ACROSS THE UNITED STATES',
    'stats.years':'Years of manufacturing','stats.boxes':'Boxes shipped','stats.brands':'US & global brands served','stats.quote':'Sample & dieline turnaround',
    'products.kicker':'PRODUCTS','products.title':'One factory, every box your brand needs',
    'products.sub':'From first unboxing to last-mile shipping — designed, printed and finished under one roof.',
    'products.all':'Browse all 47 products →',
    'p1.t':'Mailer Boxes','p1.d':'E-commerce tab-lock boxes in kraft or full-color print. Tape-free unboxing that customers remember.',
    'p2.t':'Rigid Boxes','p2.d':'Luxury setup boxes with magnetic closures, foil stamping and soft-touch wraps for premium products.',
    'p3.t':'Folding Cartons','p3.d':'Retail-ready reverse-tuck and sleeve cartons on 300–350gsm board with spot UV and window patching.',
    'p4.t':'Corrugated Shippers','p4.d':'E/B/BC-flute shipping and subscription boxes. Edge-crush tested for trans-Pacific freight.',
    'p5.t':'Gift & Custom Shapes','p5.d':'Die-cut gift boxes, pillow boxes, drawer styles and special structures for seasonal campaigns.',
    'p6.t':'Inserts & Protection','p6.d':'Molded pulp, EVA foam and corrugated inserts engineered to hold every product in place.',
    'pc.quote':'Quote this box →',
    'gal.kicker':'PRODUCT GALLERY','gal.title':'48 real builds straight off our press',
    'gal.sub':'Every photo below is a box we actually produced. Click a card to flip through the full shoot.',
    'gal.more':'Load more','gal.photos':'{n} photos','gal.hint':'Click to browse',
    'gal.all':'All','gal.rigid':'Rigid & Gift','gal.folding':'Folding Cartons','gal.mailer':'Mailers & Shipping',
    'gal.bag':'Paper Bags','gal.corrugated':'Corrugated','gal.special':'Specialty',
    'gal.quote':'Quote a box like this',
    'lb.hd':'Loading full resolution…',
    'fac.kicker':'INSIDE OUR PLANT','fac.title':'Real machines, real people, real capacity',
    'fac.sub':'Shot on our Guangzhou floor — press, die-cutting, gluing, warehouses and shipping. Click any photo to enlarge.',
    'fac.all':'All','fac.equipment':'Equipment','fac.workshop':'Workshop','fac.warehouse':'Warehouse','fac.logistics':'Logistics','fac.showroom':'Showroom',
    'cap.kicker':'CAPABILITIES','cap.title':'A printing plant built for export quality',
    'cap.sub':'Guangzhou Hongjing Printing Co., Ltd. — 15 years of offset craftsmanship, serving 15+ countries.',
    'c1.t':'Offset + Digital Presses','c1.d':'Heidelberg-class 4-color offset with PANTONE spot accuracy, plus digital runs for short orders and samples.',
    'c2.t':'Full Finishing In-House','c2.d':'Matte / gloss / soft-touch lamination, spot UV, hot foil stamping, embossing, window patching — no outsourcing.',
    'c3.t':'Certified & Sustainable','c3.d':'ISO 9001 quality system and FSC-certified paper options. Recyclable, plastic-free packaging on request.',
    'c4.t':'Export Packaging Expertise','c4.d':'Cartons drop-tested and container-optimized for LA / NY ports. DDP sea & air freight quotes available.',
    'c5.t':'Free Dieline Engineering','c5.d':'Our structural designers turn your product dimensions into a production-ready dieline within 24 hours.',
    'c6.t':'QC On Every Sheet','c6.d':'Color density checks, glue strength tests and piece-by-piece inspection before packing.',
    'proc.kicker':'HOW IT WORKS','proc.title':'From idea to doorstep in 4 steps',
    's1.t':'Share your specs','s1.d':'Use the box configurator or send us your artwork and dimensions.',
    's2.t':'Approve dieline & proof','s2.d':'Free structural design plus a 3D digital proof. Physical samples on request.',
    's3.t':'Production & QC','s3.d':'Print, finish and assemble with photo updates at every milestone.',
    's4.t':'Ship to the US','s4.d':'Sea or air freight with customs docs handled. Production 12–18 days, then sea 15–20 days or air 5–7 days to the US.',
    'quote.kicker':'QUOTE REQUEST','quote.title':'Spec your box in 30 seconds',
    'quote.sub':'Set style, size, material and quantity — send it to our team and get a firm quote within 24 hours. No email required.',
    'q.style':'Box style','q.dims':'Inside dimensions (inches)','q.L':'Length','q.W':'Width','q.H':'Height',
    'q.material':'Material','q.print':'Printing','q.finish':'Surface finish','q.qty':'Quantity',
    'st.mailer':'Mailer Box','st.folding':'Folding Carton','st.rigid':'Rigid Box','st.corrugated':'Corrugated',
    'print.none':'No print (plain)','print.one':'1-color logo print','print.cmyk':'Full color (CMYK)','print.white':'CMYK + white ink','print.foil':'CMYK + hot foil',
    'fin.none':'None','fin.matte':'Matte lamination','fin.gloss':'Gloss lamination','fin.soft':'Soft-touch + spot UV',
    'q.base':'Material & structure','q.printing':'Printing & finish','q.discount':'Volume discount',
    'q.sizeOut':'Inside size','q.matOut':'Material','q.printOut':'Printing & finish','q.qtyOut':'Quantity','q.noPrice':'Pricing is quoted per project. Send this spec and we reply within 24 hours with a firm quote and a free dieline.','q.lead':'Est. production time',
    'q.moq':'MOQ for this style: {moq} pcs',
    'q.cta':'Request Formal Quote',
    'q.foot':'Final quote confirmed with dieline & spec sheet · EXW / FOB / DDP available',
    'q.cfgLink':'📐 Want the exact dieline? Open the Box Configurator →',
    'mat.w300':'300g White Board','mat.art350':'350g Art Paper (coated)','mat.kraft':'300g Kraft',
    'mat.eflute':'E-flute corrugated','mat.bflute':'B-flute corrugated',
    'mat.grayboard':'Grayboard + art wrap','mat.bckraft':'BC-flute kraft','mat.whitecorr':'White corrugated',
    'testi.kicker':'CLIENT STORIES','testi.title':'Brands that ship with horizbox',
    't1.p':'"The mailer boxes elevated our whole unboxing. Color matched our brand orange almost perfectly against the Pantone chip, and the whole run landed a week ahead of schedule."','t1.r':'Founder, skincare brand · Austin, TX',
    't2.p':'"Dieline came back in a day, samples in five. 40,000 rigid boxes arrived in Long Beach with zero damage. This is now our only packaging vendor."','t2.r':'Operations Director, electronics retailer · Los Angeles, CA',
    't3.p':'"Their box configurator saved weeks of back-and-forth. We tested four configurations and got a free dieline for each before committing."','t3.r':'Packaging Manager, subscription box · Brooklyn, NY',
    'faq.kicker':'FAQ','faq.title':'Answers before you ask',
    'f1.q':'What is your MOQ?','f1.a':'100 pcs for mailer and corrugated boxes, 200 pcs for folding cartons and rigid boxes. Sample orders from 1 pc are welcome for testing.',
    'f2.q':'Can I get samples before mass production?','f2.a':'Yes. Blank structural samples are free; printed color proofs take 3–5 working days. You only cover the courier.',
    'f3.q':'How long is production and shipping to the US?','f3.a':'Production runs 12–18 days after proof approval (15–20 days for rigid boxes with heavy finishing). Sea freight to LA / Long Beach adds about 15–20 days; air freight 5–7 days.',
    'f4.q':'What files do you need for printing?','f4.a':"Print-ready PDF or AI files with artwork at 300 dpi, CMYK color mode. Don't have a dieline? Our designers build it free in 24 hours.",
    'f5.q':'Which payments and trade terms do you accept?','f5.a':'T/T, PayPal and major credit cards. We quote EXW, FOB and DDP — most US clients choose DDP so duties are pre-paid.',
    'contact.kicker':'CONTACT','contact.title':"Let's build your box",
    'contact.sub':"Send your specs — a packaging engineer replies within one business day. WhatsApp and email both work.",
    'contact.addr':'Room 102, No.10 Xiapu Huanbao 1st Rd, Xintang, Zengcheng, Guangzhou, China',
    'form.name':'Your name','form.company':'Company','form.email':'Email *','form.phone':'WhatsApp / Phone',
    'form.msg':'Tell us about your project (spec, quantity, deadline)',
    'form.submit':'Send Inquiry →',
    'form.ok':'✓ Received! We\'ll reply within one business day.',
    'form.err':'✗ Send failed — please message us on WhatsApp or email us directly.',
    'q.emailTitle':'Box Quote Request',
    'q.emailBody':'Hi horizbox — please quote this spec:\n\n• Style: {style}\n• Size: {L} × {W} × {H} in\n• Material: {mat}\n• Printing: {print}\n• Finish: {finish}\n• Quantity: {qty} pcs\n\nPlease send your best quote and a dieline.',
    'footer.tag':'Packaging beyond the horizon.',
    'footer.since':'Manufacturer of custom paper & corrugated packaging · Est. 2011 · Guangzhou, China',
    'footer.estimator':'📐 Free box configurator',
    'sub.title':'Packaging tips, once a month.',
    'sub.h2':'Stay in the loop.',
    'sub.sub':'New box structures, material guides and factory news — straight to your inbox. No spam, unsubscribe any time.',
    'sub.name':'Your name (optional)','sub.email':'Email address *','sub.btn':'Subscribe →',
    'sub.ok':'✓ Subscribed! Thanks for joining us.','sub.dup':'✓ You are already on the list.',
    'sub.err':'✗ Could not subscribe — please try again later.','sub.bad':'✗ Please enter a valid email address.',
    'faq.kicker':'FAQ','faq.title':'Custom packaging questions, answered','faq.sub':'Everything US brands ask before ordering — MOQ, lead time, dielines, shipping and more.',
    'f1.q':'What is your minimum order quantity (MOQ)?','f1.a':'Our MOQ starts at 100 pieces — mailer and corrugated boxes from 100, folding cartons and rigid boxes from 200. We also accept single-unit samples so you can test quality first.',
    'f2.q':'Can I get a sample before a bulk order?','f2.a':'Yes. Blank structural samples are free; printed prototypes take 3–5 business days and you only cover shipping.',
    'f3.q':'How long is production and US shipping?','f3.a':'Production runs 12–18 days after proof approval (15–20 days for rigid boxes with heavy finishing). Sea freight to LA / Long Beach adds about 15–20 days; air freight 5–7 days.',
    'f4.q':'What artwork files do you need for printing?','f4.a':'PDF or AI vector files at 300 DPI in CMYK with 3mm bleed. No dieline yet? Our designers create one free within 24 hours.',
    'f5.q':'What payment methods and trade terms do you support?','f5.a':'We accept T/T bank transfer, PayPal and major credit cards. We quote EXW, FOB or DDP — most US clients choose DDP with duties prepaid for a hassle-free delivery.',
    'f6.q':'Do you provide free dieline and structural design?','f6.a':'Yes. Our structural designers turn your product dimensions into a production-ready dieline within 24 hours, completely free, before you place any order.',
    'f7.q':'What materials and certifications do you offer?','f7.a':'Kraft, art paper and white card from 200–400gsm, plus E/B/BC-flute corrugated board. FSC-certified paper is available and our plant runs an ISO 9001 quality system. Recyclable, plastic-free options on request.',
    'f8.q':'Do you protect my design and sign an NDA?','f8.a':'Yes. We treat the artwork and product details of every client as confidential and can sign an NDA on request. Your designs are never reused or shared with third parties.',
    'gfx.kicker':'KEY FACTS AT A GLANCE','gfx.title':'horizbox in one table','gfx.def':'horizbox is a factory-direct custom packaging manufacturer in Guangzhou, China, established in 2011, producing mailer boxes, rigid gift boxes, folding cartons and corrugated shippers for US and global brands. Minimum orders start at 100 pieces and free structural dielines are delivered within 24 hours.','gfx.note':'All figures verified November 2026. Pricing is quoted per project — no public price list.',
    'gfx.c1':'Box type','gfx.c2':'MOQ','gfx.c3':'Production lead time','gfx.c4':'Typical material','gfx.c5':'Best for',
    'gfx.r1t':'Mailer Box','gfx.r1q':'100 pcs','gfx.r1l':'12–18 days','gfx.r1m':'E-flute corrugated, kraft / white','gfx.r1b':'E-commerce, subscription, D2C',
    'gfx.r2t':'Rigid Box','gfx.r2q':'200 pcs','gfx.r2l':'15–20 days','gfx.r2m':'Greyboard + coated art paper','gfx.r2b':'Cosmetics, jewelry, luxury gifts',
    'gfx.r3t':'Folding Carton','gfx.r3q':'200 pcs','gfx.r3l':'12–18 days','gfx.r3m':'350g art paper / 300g white card','gfx.r3b':'Retail, cosmetics, food',
    'gfx.r4t':'Corrugated Shipper','gfx.r4q':'100 pcs','gfx.r4l':'12–18 days','gfx.r4m':'B-flute / BC-flute board','gfx.r4b':'Bulk freight, Amazon FBA'
  },
  zh: {
    'nav.home':'首页','nav.products':'产品中心','nav.capabilities':'工厂实力','nav.factory':'走进工厂','nav.blog':'博客','nav.process':'合作流程',
    'nav.quote':'索取报价','nav.estimator':'盒型配置器','nav.configurator':'盒型配置器','nav.faq':'常见问题','nav.contact':'联系我们','nav.cta':'获取报价',
    'mb.wa':'WhatsApp 咨询',
    'hero.wa':'想直接聊？WhatsApp 联系我们 →',
    'pc.wa':'WhatsApp 咨询',
    'wa.quote':'把这份报价发到 WhatsApp',
    'wa.ask':'在 WhatsApp 咨询这款',
    'wa.cta':'WhatsApp 立即沟通',
    'wa.title':'在 WhatsApp 上联系我们',
    'wa.sub':'通常几小时内回复 · 周一至周六 9:00–21:00',
    'wa.start':'开始聊天',
    'wa.hours':'通常几小时内回复 · 周一至周六 9:00–21:00（北京时间）',
    'wa.product':'你好宏境，我对「{p}」感兴趣，请发规格与报价，谢谢！',
    'wa.general':'你好宏境，我想咨询定制包装盒报价，需求如下：',
    'hero.badge':'宏境印刷 · 2011 年建厂 · 广州',
    'hero.title':'让包装为你的品牌<em style="font-style:normal;color:#FF7A45">带货</em>。',
    'hero.sub':'飞机盒、天地盖、折叠卡盒、瓦楞外箱——为美国品牌量身定制。胶印品质、工厂直供，24 小时内给出正式报价。',
    'hero.cta1':'立即获取报价','hero.cta2':'浏览产品','hero.cta3':'免费盒型配置器',
    'hero.note':'免费刀版设计 · 免费库存样品 · 100 个起订',
    'trust.text':'美国电商、美妆与食品品牌信赖的包装制造商',
    'stats.years':'年生产经验','stats.boxes':'个包装箱出货','stats.brands':'服务美国及全球品牌','stats.quote':'小时出样与刀版设计',
    'products.kicker':'产品中心','products.title':'一家工厂，满足品牌全部包装需求',
    'products.sub':'从开箱体验到长途运输——设计、印刷、后道全部自有产线完成。',
    'products.all':'查看全部 47 款产品 →',
    'p1.t':'飞机盒','p1.d':'电商插扣式包装盒，牛皮纸或全彩印刷。免胶带开箱体验，让顾客过目不忘。',
    'p2.t':'天地盖礼盒','p2.d':'高端固定盒，磁吸闭合、烫金工艺、软触膜裱糊，衬托产品高级感。',
    'p3.t':'折叠卡盒','p3.d':'零售插舌盒与套筒盒，300–350g 白板纸，局部 UV 与开窗工艺。',
    'p4.t':'瓦楞外箱','p4.d':'E/B/BC 楞运输箱与订阅盒，通过边压强度测试，胜任跨太平洋运输。',
    'p5.t':'异形礼盒','p5.d':'模切礼盒、枕头盒、抽屉盒等特殊结构，适合节日营销活动。',
    'p6.t':'内衬与保护','p6.d':'纸浆模塑、EVA 泡棉与瓦楞内衬，固定每一件产品。',
    'pc.quote':'给这个盒子报价 →',
    'gal.kicker':'产品图库','gal.title':'47 款实拍·全部出自本厂产线',
    'gal.sub':'以下每一张照片都是我们真实生产过的盒子。点击卡片即可翻看完整实拍图。',
    'gal.more':'加载更多','gal.photos':'{n} 张实拍','gal.hint':'点击查看',
    'gal.all':'全部','gal.rigid':'硬盒礼盒','gal.folding':'折叠卡盒','gal.mailer':'邮寄运输',
    'gal.bag':'纸袋','gal.corrugated':'瓦楞纸箱','gal.special':'特色工艺',
    'fac.all':'全部','fac.equipment':'生产设备','fac.workshop':'生产车间','fac.warehouse':'仓储','fac.logistics':'出货','fac.showroom':'展厅',
    'gal.quote':'按此款式报价',
    'lb.hd':'高清原图加载中…',
    'fac.kicker':'走进工厂','fac.title':'真实设备 · 真实产线 · 真实产能',
    'fac.sub':'以下照片全部摄于广州工厂现场——印刷、模切、糊盒、仓储与出货。点击照片可放大查看。',
    'cap.kicker':'工厂实力','cap.title':'为出口品质而建的印刷工厂',
    'cap.sub':'广州市宏境印刷有限公司——15 年胶印工艺积淀，服务 15+ 个国家与地区。',
    'c1.t':'胶印 + 数码印刷','c1.d':'海德堡级四色胶印机，PANTONE 专色精准还原；数码机满足短单与打样。',
    'c2.t':'后道工艺全自有','c2.d':'哑膜 / 光膜 / 软触膜、局部 UV、烫金、击凸、开窗贴——全部厂内完成，不外包。',
    'c3.t':'认证与环保','c3.d':'ISO 9001 质量体系，FSC 认证纸张可选，支持可回收无塑包装方案。',
    'c4.t':'出口包装经验','c4.d':'纸箱经跌落测试并针对洛杉矶 / 纽约港口优化装箱，可报 DDP 海运与空运。',
    'c5.t':'免费刀版设计','c5.d':'结构设计师 24 小时内将你的产品尺寸转化为可生产刀版图。',
    'c6.t':'逐张质检','c6.d':'色差密度检测、粘合强度测试，装箱前逐件检验。',
    'proc.kicker':'合作流程','proc.title':'四步走：从想法到上门',
    's1.t':'提交需求','s1.d':'使用盒型配置器，或直接发送设计稿与尺寸。',
    's2.t':'确认刀版与打样','s2.d':'免费结构设计 + 3D 数字样，可寄实物样品。',
    's3.t':'生产与质检','s3.d':'印刷、后道、组装，每个节点拍照同步进度。',
    's4.t':'发往美国','s4.d':'海运或空运，报关文件代办；生产 12–18 天，海运到美约 15–20 天、空运 5–7 天。',
    'quote.kicker':'索取报价','quote.title':'30 秒配好你的盒子',
    'quote.sub':'选好款式、尺寸、材质与数量，发给我们，24 小时内给出正式报价，无需留邮箱。',
    'q.style':'盒子款式','q.dims':'内径尺寸（英寸）','q.L':'长','q.W':'宽','q.H':'高',
    'q.material':'材质','q.print':'印刷工艺','q.finish':'表面处理','q.qty':'数量',
    'st.mailer':'飞机盒','st.folding':'折叠卡盒','st.rigid':'天地盖礼盒','st.corrugated':'瓦楞箱',
    'print.none':'不印刷（空白）','print.one':'单色 Logo 印刷','print.cmyk':'四色全彩（CMYK）','print.white':'四色 + 白墨','print.foil':'四色 + 烫金',
    'fin.none':'无','fin.matte':'哑光覆膜','fin.gloss':'光面覆膜','fin.soft':'软触膜 + 局部 UV',
    'q.sizeOut':'内径尺寸','q.matOut':'材质','q.printOut':'印刷与后道','q.qtyOut':'数量','q.noPrice':'单价按项目核算。把这份规格发给我们，24 小时内给你正式报价与免费刀版图。',
    'q.lead':'预计生产周期',
    'q.moq':'该款起订量：{moq} 个',
    'q.cta':'索取正式报价单',
    'q.foot':'正式报价以刀版图与规格书为准 · 可报 EXW / FOB / DDP',
    'q.cfgLink':'📐 想要精确刀版图？打开盒型配置器 →',
    'mat.w300':'300g 白板纸','mat.art350':'350g 铜版纸（涂布）','mat.kraft':'300g 牛皮纸',
    'mat.eflute':'E 楞瓦楞','mat.bflute':'B 楞瓦楞',
    'mat.grayboard':'灰板 + 铜版裱糊','mat.bckraft':'BC 楞牛皮','mat.whitecorr':'白色瓦楞',
    'testi.kicker':'客户评价','testi.title':'选择宏境发货的品牌',
    't1.p':'"飞机盒提升了整个开箱体验。与 PANTONE 色卡对比，橙色还原度几乎完美，整批货还比计划提前一周完成。"',
    't1.r':'创始人 · 护肤品牌 · 得克萨斯州奥斯汀',
    't2.p':'"刀版一天就出，样品五天到。4 万个天地盖运到长滩港零破损，现在包装只找他们。"',
    't2.r':'运营总监 · 电子产品零售商 · 加州洛杉矶',
    't3.p':'"盒型配置器帮我们省了几周来回沟通。下单前测了四种配置，每一个都拿到了免费刀版图。"',
    't3.r':'包装经理 · 订阅盒公司 · 纽约布鲁克林',
    'faq.kicker':'常见问题','faq.title':'你想问的都在这里',
    'f1.q':'起订量是多少？','f1.a':'飞机盒与瓦楞箱 100 个起订，折叠卡盒与天地盖 200 个起订。打样 1 个也接，欢迎先测品质。',
    'f2.q':'大批量生产前可以先拿样品吗？','f2.a':'可以。空白结构样品免费，彩色印刷样 3–5 个工作日，仅需承担快递费。',
    'f3.q':'生产周期和美国运输时间多久？','f3.a':'确认稿后生产 12–18 天（精装礼盒等重工艺 15–20 天）。海运至洛杉矶/长滩约 15–20 天，空运 5–7 天。',
    'f4.q':'印刷需要提供什么文件？','f4.a':'300 dpi、CMYK 色彩模式的 PDF 或 AI 矢量文件。没有刀版图？我们的设计师 24 小时内免费出图。',
    'f5.q':'支持哪些付款方式和贸易条款？','f5.a':'支持电汇、PayPal 及主流信用卡。可报 EXW、FOB、DDP——多数美国客户选择 DDP，关税预付省心。',
    'contact.kicker':'联系我们','contact.title':'一起来做你的盒子',
    'contact.sub':'把规格发给我们，包装工程师 1 个工作日内回复。WhatsApp 与邮箱均可。',
    'contact.addr':'中国广州市增城区新塘镇夏埔环保一路10号102室',
    'form.name':'您的姓名','form.company':'公司名称','form.email':'邮箱 *','form.phone':'WhatsApp / 电话',
    'form.msg':'描述您的项目需求（规格、数量、交期）',
    'form.submit':'发送询盘 →',
    'form.ok':'✓ 已收到！我们将在 1 个工作日内回复。',
    'form.err':'✗ 提交失败，请直接通过 WhatsApp 或邮件联系我们。',
    'q.emailTitle':'盒子报价需求',
    'q.emailBody':'您好，请为以下规格报价：\n\n• 款式：{style}\n• 尺寸：{L} × {W} × {H} 英寸\n• 材质：{mat}\n• 印刷：{print}\n• 后道：{finish}\n• 数量：{qty} 个\n\n请给出最优报价与刀版图，谢谢！',
    'footer.tag':'包装，送达更远的视界。',
    'footer.since':'定制纸类及瓦楞包装制造商 · 2011 年成立 · 中国广州',
    'footer.estimator':'📐 免费盒型配置器',
    'sub.title':'每月一封，包装干货直达邮箱',
    'sub.h2':'订阅我们的最新动态',
    'sub.sub':'新盒型、材料指南与工厂动态，第一时间发送到你的邮箱。绝不群发广告，随时可退订。',
    'sub.name':'你的称呼（选填）','sub.email':'邮箱地址 *','sub.btn':'订阅更新 →',
    'sub.ok':'✓ 订阅成功，感谢关注！','sub.dup':'✓ 你已在订阅列表中。',
    'sub.err':'✗ 订阅失败，请稍后重试。','sub.bad':'✗ 请输入有效的邮箱地址。',
    'f6.q':'你们提供免费刀版和包装结构设计吗？','f6.a':'提供。结构设计师会在 24 小时内，将你的产品尺寸转化成可生产的刀版图，完全免费，下单前即可拿到。',
    'f7.q':'你们提供哪些材料与环保认证？','f7.a':'200–400g 牛皮纸、铜版纸、白板纸，以及 E/B/BC 楞瓦楞纸板。可提供 FSC 认证纸张，工厂通过 ISO 9001 质量体系，支持可回收无塑方案。',
    'f8.q':'你们会保护我的设计、签保密协议吗？','f8.a':'会。我们将每位客户的图稿与产品信息严格保密，可按需签署 NDA。你的设计绝不会被复用或透露给第三方。',
    'gfx.kicker':'核心事实一览','gfx.title':'一张表看懂 horizbox','gfx.def':'horizbox 是位于中国广州的工厂直营定制包装制造商，2011 年成立，为美国及全球品牌生产飞机盒、天地盖礼盒、折叠卡盒与瓦楞运输箱。100 个起订，24 小时内免费提供结构刀版图。','gfx.note':'以上数据核实于 2026 年 11 月。价格按项目报价，不公开价目表。',
    'gfx.c1':'盒型','gfx.c2':'起订量','gfx.c3':'生产周期','gfx.c4':'常用材质','gfx.c5':'适用场景',
    'gfx.r1t':'飞机盒','gfx.r1q':'100 个','gfx.r1l':'12–18 天','gfx.r1m':'E 楞瓦楞，牛皮纸/白色','gfx.r1b':'电商、订阅盒、D2C',
    'gfx.r2t':'天地盖礼盒','gfx.r2q':'200 个','gfx.r2l':'15–20 天','gfx.r2m':'灰板裱铜版纸','gfx.r2b':'美妆、珠宝、高端礼盒',
    'gfx.r3t':'折叠卡盒','gfx.r3q':'200 个','gfx.r3l':'12–18 天','gfx.r3m':'350g 铜版纸 / 300g 白卡','gfx.r3b':'零售、美妆、食品',
    'gfx.r4t':'瓦楞运输箱','gfx.r4q':'100 个','gfx.r4l':'12–18 天','gfx.r4m':'B 楞 / BC 楞瓦楞纸板','gfx.r4b':'大宗运输、亚马逊 FBA'
  }
};

/* ---------------- State & helpers ---------------- */
let lang = localStorage.getItem('hp-lang') || 'en';
const $  = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
// 站点不展示价格，金额格式化已停用

/* ---------------- Language toggle (no refresh) ---------------- */
function applyLang(l, animate = true){
  lang = l;
  localStorage.setItem('hp-lang', l);
  document.documentElement.lang = l === 'zh' ? 'zh-CN' : 'en';
  const dict = I18N[l];
  const doSwap = () => {
    $$('[data-i18n]').forEach(el => {
      const k = el.dataset.i18n;
      if (dict[k]) el.textContent = dict[k].includes('{moq}') ? dict[k] : dict[k];
    });
    $$('[data-i18n-html]').forEach(el => { const k = el.dataset.i18nHtml; if (dict[k]) el.innerHTML = dict[k]; });
    $$('[data-i18n-ph]').forEach(el => { const k = el.dataset.i18nPh; if (dict[k]) el.placeholder = dict[k]; });
    $$('.lang-opt').forEach(o => o.classList.toggle('active', o.dataset.lang === l));
    buildMaterialChips();       // material chips carry translated labels
    updateQuote(false);         // refresh texts inside quote summary
    renderFilters(); renderGallery();   // gallery cards carry bilingual names
    syncWaLinks();                      // WhatsApp links carry translated pre-filled text
    document.body.classList.remove('lang-fading');
  };
  if (animate){
    document.body.classList.add('lang-fading');
    setTimeout(doSwap, 180);
  } else doSwap();
}
const langToggle = $('#langToggle');
if (langToggle) langToggle.addEventListener('click', e => {
  const opt = e.target.closest('.lang-opt');
  applyLang(opt ? opt.dataset.lang : (lang === 'en' ? 'zh' : 'en'));
});

/* ---------------- Spec builder (no pricing on site) ---------------- */
const STYLES = {
  mailer:     { minQty:100, lead:[12,18], mats:['kraft','eflute','whitecorr'] },
  folding:    { minQty:200, lead:[12,16], mats:['w300','art350','kraft'] },
  rigid:      { minQty:200, lead:[18,25], mats:['grayboard','art350'] },
  corrugated: { minQty:100, lead:[10,15], mats:['eflute','bflute','bckraft'] }
};
const PRINT_KEY  = { none:'print.none', one:'print.one', cmyk:'print.cmyk', white:'print.white', foil:'print.foil' };
const FINISH_KEY = { none:'fin.none', matte:'fin.matte', gloss:'fin.gloss', soft:'fin.soft' };

const state = { style:'mailer', mat:'kraft', L:8, W:6, H:4, qty:1000, printSel:'cmyk', finSel:'matte' };

/* log-scale quantity: slider 0..100 → 100..50000 */
function sliderToQty(v){ return Math.round(100 * Math.pow(500, v/100)); }
function qtyToSlider(q){ return Math.round(100 * Math.log(q/100) / Math.log(500)); }


function buildMaterialChips(){
  const wrap = $('#matGroup');
  if (!wrap) return;
  wrap.innerHTML = '';
  STYLES[state.style].mats.forEach(m => {
    const b = document.createElement('button');
    b.className = 'chip' + (m === state.mat ? ' active' : '');
    b.dataset.mat = m;
    b.textContent = I18N[lang]['mat.' + m];
    b.addEventListener('click', () => { state.mat = m; buildMaterialChips(); updateQuote(); });
    wrap.appendChild(b);
  });
  if (!STYLES[state.style].mats.includes(state.mat)) {
    state.mat = STYLES[state.style].mats[0];
    buildMaterialChips();
  }
}

/* animated number tween */
function tween(el, target, formatter){
  const from = parseFloat(el.dataset.val || '0');
  const to = target;
  el.dataset.val = to;
  const t0 = performance.now(), dur = 420;
  function step(t){
    const p = Math.min((t - t0)/dur, 1);
    const e = 1 - Math.pow(1-p, 3);
    el.textContent = formatter(from + (to-from)*e);
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function updateQuote(animate = true){
  const summary = $('#quoteSummary');
  if (!summary) return;   /* 报价配置器仅首页存在，其它页面跳过 */
  const s = STYLES[state.style];
  $('#rSize').textContent  = state.L + ' × ' + state.W + ' × ' + state.H + (lang==='zh' ? ' 英寸' : ' in');
  $('#rMat').textContent   = I18N[lang]['mat.' + state.mat];
  $('#rPrint').textContent = I18N[lang][PRINT_KEY[state.printSel]] + ' · ' + I18N[lang][FINISH_KEY[state.finSel]];
  $('#rQty').textContent   = state.qty.toLocaleString() + (lang==='zh' ? ' 个' : ' pcs');
  $('#rLead').textContent  = s.lead[0] + '–' + s.lead[1] + (lang==='zh' ? ' 天' : ' days');
  const qtyOut = $('#qtyOut'); if (qtyOut) qtyOut.textContent = state.qty.toLocaleString() + (lang==='zh' ? ' 个' : ' pcs');
  const qsTag = $('#qsStyleTag'); if (qsTag) qsTag.textContent = I18N[lang]['st.' + state.style];
  const moq = $('#moqNote'); if (moq) moq.textContent = I18N[lang]['q.moq'].replace('{moq}', s.minQty);
  const range = $('#qtyRange');
  if (range) range.style.setProperty('--fill', range.value + '%');
  if (animate){
    summary.classList.remove('bump'); void summary.offsetWidth; summary.classList.add('bump');
  }
  syncWaLinks();   // pre-filled WhatsApp text follows the live quote
}

/* control events（配置器仅首页存在，逐个空值守卫） */
$$('#styleCards .style-card').forEach(btn => btn.addEventListener('click', () => {
  $$('#styleCards .style-card').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  state.style = btn.dataset.style;
  state.mat = STYLES[state.style].mats[0];
  buildMaterialChips();
  updateQuote();
}));
['dimL','dimW','dimH'].forEach((id,i) => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('input', e => {
    const v = parseFloat(e.target.value);
    if (!isNaN(v)) state[['L','W','H'][i]] = Math.min(Math.max(v,0.5),40);
    updateQuote();
  });
});
const printSel = $('#printSel'); if (printSel) printSel.addEventListener('change', e => { state.printSel = e.target.value; updateQuote(); });
const finSel = $('#finSel'); if (finSel) finSel.addEventListener('change',  e => { state.finSel  = e.target.value; updateQuote(); });
const qtyRange = $('#qtyRange'); if (qtyRange) qtyRange.addEventListener('input', e => {
  state.qty = sliderToQty(+e.target.value);
  updateQuote();
});

/* product card → preset calculator style */
$$('.pc-link').forEach(a => a.addEventListener('click', () => {
  const st = a.dataset.style;
  const btn = document.querySelector(`.style-card[data-style="${st}"]`);
  if (btn) btn.click();
  setTimeout(() => $('#quote').scrollIntoView({behavior:'smooth'}), 60);
}));

/* request formal quote → prefill message */
const reqQuoteBtn = $('#reqQuoteBtn');
if (reqQuoteBtn) reqQuoteBtn.addEventListener('click', () => {
  const body = I18N[lang]['q.emailBody']
    .replace('{style}', I18N[lang]['st.' + state.style])
    .replace('{L}', state.L).replace('{W}', state.W).replace('{H}', state.H)
    .replace('{mat}', I18N[lang]['mat.' + state.mat])
    .replace('{print}', I18N[lang][PRINT_KEY[state.printSel]])
    .replace('{finish}', I18N[lang][FINISH_KEY[state.finSel]])
    .replace('{qty}', state.qty.toLocaleString());
  const msg = $('#fMsg');
  if (msg) { msg.value = body; msg.focus(); }
});

/* ---------------- Contact form — real lead capture to WP REST ---------------- */
const contactForm = $('#contactForm');
if (contactForm) contactForm.addEventListener('submit', async e => {
  e.preventDefault();
  const form = e.target;
  const btn  = form.querySelector('button[type=submit]');
  const ok   = $('#formOk');
  const name    = $('#fName').value.trim();
  const company = $('#fCompany').value.trim();
  const email   = $('#fEmail').value.trim();
  const phone   = $('#fPhone').value.trim();
  const msg     = $('#fMsg').value.trim();
  if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){
    $('#fEmail').focus();
    $('#fEmail').style.borderColor = '#E5484D';
    setTimeout(() => $('#fEmail').style.borderColor = '', 1600);
    return;
  }
  btn.disabled = true;
  ok.hidden = true;
  const parts = [];
  if (name)    parts.push('Name: ' + name);
  if (company) parts.push('Company: ' + company);
  if (phone)   parts.push('WhatsApp/Phone: ' + phone);
  if (msg)     parts.push('Message: ' + msg);
  try {
    const res = await fetch('/wp-json/horizbox/v1/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json;charset=UTF-8' },
      body: JSON.stringify({
        source: 'website_contact_form',
        name: name || email.split('@')[0],
        contact: email,
        notes: parts.join(' | '),
        lang: lang
      })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) throw new Error(data.error || 'HTTP ' + res.status);
    ok.textContent = I18N[lang]['form.ok'];
    ok.hidden = false;
    form.reset();
    setTimeout(() => { ok.hidden = true; }, 8000);
  } catch (err) {
    ok.textContent = I18N[lang]['form.err'];
    ok.style.color = '#E5484D';
    ok.hidden = false;
    setTimeout(() => { ok.hidden = true; ok.style.color = ''; }, 8000);
  } finally {
    btn.disabled = false;
  }
});

/* ---------------- Subscribe form — register a Subscriber via WP REST ---------------- */
(function () {
  const form = document.getElementById('subscribeForm');
  if (!form) return;
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn  = form.querySelector('button[type=submit]');
    const hint = document.getElementById('subscribeMsg');
    const email = document.getElementById('subEmail').value.trim();
    const name  = (document.getElementById('subName') || {}).value || '';
    if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      hint.textContent = I18N[lang]['sub.bad'];
      hint.style.color = '#E5484D';
      hint.hidden = false;
      document.getElementById('subEmail').focus();
      return;
    }
    btn.disabled = true; hint.hidden = true;
    try {
      const res = await fetch('/wp-json/horizbox/v1/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json;charset=UTF-8' },
        body: JSON.stringify({ email: email, name: name.trim() })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.message || 'HTTP ' + res.status);
      hint.textContent = data.duplicate ? I18N[lang]['sub.dup'] : I18N[lang]['sub.ok'];
      hint.style.color = '';
      hint.hidden = false;
      form.reset();
    } catch (err) {
      hint.textContent = I18N[lang]['sub.err'];
      hint.style.color = '#E5484D';
      hint.hidden = false;
    } finally {
      btn.disabled = false;
    }
  });
})();

/* ---------------- Header scroll state ---------------- */
const header = $('#header');
if (header) window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 30), {passive:true});

/* ---------------- Mobile nav ---------------- */
const nav = $('#nav'), backdrop = $('#navBackdrop'), hamburger = $('#hamburger');
function setNav(open){
  if (!nav) return;
  nav.classList.toggle('open', open);
  if (backdrop) backdrop.classList.toggle('show', open);
  document.body.style.overflow = open ? 'hidden' : '';
}
if (hamburger) hamburger.addEventListener('click', () => setNav(!nav || !nav.classList.contains('open')));
if (backdrop) backdrop.addEventListener('click', () => setNav(false));
if (nav) nav.addEventListener('click', e => { if (e.target.tagName === 'A') setNav(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav && nav.classList.contains('open')) setNav(false); });
window.addEventListener('resize', () => { if (window.innerWidth > 680) setNav(false); });

/* ---------------- Scroll reveal ---------------- */
const io = new IntersectionObserver(entries => {
  entries.forEach(en => { if (en.isIntersecting){ en.target.classList.add('visible'); io.unobserve(en.target); } });
}, {threshold:.12});
$$('.reveal').forEach(el => io.observe(el));

/* ---------------- Stat counters ---------------- */
const cio = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target, target = +el.dataset.target, t0 = performance.now();
    (function tick(t){
      const p = Math.min((t-t0)/1600, 1), e = 1 - Math.pow(1-p,3);
      el.textContent = Math.round(target*e);
      if (p<1) requestAnimationFrame(tick);
    })(t0);
    cio.unobserve(el);
  });
}, {threshold:.6});
$$('.counter').forEach(el => cio.observe(el));

/* ---------------- Product card subtle tilt (pointer devices only) ---------------- */
if (window.matchMedia('(hover:hover) and (pointer:fine)').matches)
$$('[data-tilt]').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left)/r.width - .5, y = (e.clientY - r.top)/r.height - .5;
    card.style.transform = `translateY(-8px) rotateX(${-y*4}deg) rotateY(${x*4}deg)`;
  });
  card.addEventListener('mouseleave', () => card.style.transform = '');
});

/* ---------------- Testimonial slider（仅首页） ---------------- */
const testiTrack = $('#testiTrack'), dotsWrap = $('#tDots');
let tIndex = 0, tTimer = null; const tCount = 3;
function goTo(i){
  tIndex = (i + tCount) % tCount;
  const track = $('#testiTrack');
  if (track) track.style.transform = `translateX(-${tIndex*100}%)`;
  if (dotsWrap) $$('#tDots span').forEach((d,j) => d.classList.toggle('active', j===tIndex));
}
if (testiTrack && dotsWrap) {
  for (let i=0;i<tCount;i++){
    const d = document.createElement('span');
    if (i===0) d.classList.add('active');
    d.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(d);
  }
  const tPrev = $('#tPrev'), tNext = $('#tNext');
  if (tPrev) tPrev.addEventListener('click', () => goTo(tIndex-1));
  if (tNext) tNext.addEventListener('click', () => goTo(tIndex+1));
  tTimer = setInterval(() => goTo(tIndex+1), 6000);
  const wrap = testiTrack.closest('.testi-wrap');
  if (wrap) {
    wrap.addEventListener('mouseenter', () => clearInterval(tTimer));
    wrap.addEventListener('mouseleave', () => { tTimer = setInterval(() => goTo(tIndex+1), 6000); });
  }
}

/* ---------------- WhatsApp ---------------- */
const WA = (window.SITE_CONFIG && window.SITE_CONFIG.wa) || '8618675845888';
const waLink = msg => 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg);

function quoteMsg(){
  return I18N[lang]['q.emailBody']
    .replace('{style}', I18N[lang]['st.' + state.style])
    .replace('{L}', state.L).replace('{W}', state.W).replace('{H}', state.H)
    .replace('{mat}', I18N[lang]['mat.' + state.mat])
    .replace('{print}', I18N[lang][PRINT_KEY[state.printSel]])
    .replace('{finish}', I18N[lang][FINISH_KEY[state.finSel]])
    .replace('{qty}', state.qty.toLocaleString());
}
function syncWaLinks(){
  const waQuoteBtn = $('#waQuoteBtn');
  if (waQuoteBtn) waQuoteBtn.href = waLink(quoteMsg());
  $$('.pc-wa').forEach(a => {
    const name = I18N[lang][a.dataset.p + '.t'];
    a.href = waLink(I18N[lang]['wa.product'].replace('{p}', name));
  });
  $$('#contactWaBtn, .wa-panel-btn').forEach(a => { if (!a.dataset.locked) a.href = waLink(I18N[lang]['wa.general']); });
}

/* 悬浮气泡：点击展开 / 关闭 / 点击外部关闭 / 首次来访自动弹一次 */
const fab = $('#waFab');
function toggleFab(open){
  if (!fab) return;
  fab.classList.toggle('open', open);
  if (open) sessionStorage.setItem('hp-wa-seen', '1');
}
if (fab) {
  const bubble = $('#waBubble'), panelClose = $('#waPanelClose');
  if (bubble) bubble.addEventListener('click', e => { e.stopPropagation(); toggleFab(!fab.classList.contains('open')); });
  if (panelClose) panelClose.addEventListener('click', e => { e.stopPropagation(); toggleFab(false); });
  document.addEventListener('click', e => { if (fab.classList.contains('open') && !fab.contains(e.target)) toggleFab(false); });
  setTimeout(() => { if (!sessionStorage.getItem('hp-wa-seen')) toggleFab(true); }, 6000);
  setTimeout(() => { if (fab.classList.contains('open')) toggleFab(false); }, 14000);
}

/* ---------------- Product gallery ---------------- */
const CATS = ['all','rigid','folding','mailer','bag','corrugated','special'];
const PAGE = 12;
let galCat = 'all', galShown = PAGE;
const P = () => window.PRODUCTS || [];
const nameOf = p => (lang === 'zh' ? p.zh : p.en);
const srcOf = f => 'https://horizbox.com/assets/products/' + f;
const catCount = c => c === 'all' ? P().length : P().filter(p => p.cat === c).length;

function renderFilters(){
  const wrap = $('#galFilters'); if (!wrap) return;
  wrap.innerHTML = '';
  CATS.forEach(c => {
    const b = document.createElement('button');
    b.className = c === galCat ? 'active' : '';
    b.innerHTML = I18N[lang]['gal.' + c] + '<span>' + catCount(c) + '</span>';
    b.addEventListener('click', () => { galCat = c; galShown = PAGE; renderFilters(); renderGallery(); });
    wrap.appendChild(b);
  });
}

function renderGallery(){
  const grid = $('#galGrid'); if (!grid) return;
  grid.innerHTML = '';
  const list = P().filter(p => galCat === 'all' || p.cat === galCat);
  list.slice(0, galShown).forEach((p, i) => {
    const card = document.createElement('article');
    card.className = 'gal-card';
    card.style.animationDelay = (i % PAGE) * 40 + 'ms';
    card.innerHTML =
      '<div class="gal-thumb"><img src="' + srcOf(p.cover) + '" alt="' + nameOf(p) + ' — custom ' + (p.cat || 'packaging') + ' by horizbox" loading="lazy"></div>' +
      '<div class="gal-info"><b>' + nameOf(p) + '</b><span>' + I18N[lang]['gal.photos'].replace('{n}', p.count) + '</span></div>' +
      '<span class="gal-badge">' + I18N[lang]['gal.hint'] + '</span>';
    card.addEventListener('click', () => openLb(p));
    grid.appendChild(card);
  });
  const total = P().filter(p => galCat === 'all' || p.cat === galCat).length;
  const galMore = $('#galMore');
  if (galMore && galMore.parentElement) galMore.parentElement.hidden = galShown >= total;
}
const galMore = $('#galMore');
if (galMore) galMore.addEventListener('click', () => { galShown += PAGE; renderGallery(); });

/* ---------------- Lightbox ---------------- */
let lbList = [], lbThumbs = [], lbIdx = 0, lbName = '', lbCat = 'rigid', lbToken = 0;
const CAT2STYLE = { rigid:'rigid', folding:'folding', mailer:'mailer', bag:'folding', corrugated:'corrugated', special:'folding' };
function openLb(p){
  lbList = p.imgs; lbThumbs = p.thumbs; lbIdx = 0; lbName = nameOf(p); lbCat = p.cat;
  $('#lbWa').href = waLink(I18N[lang]['wa.product'].replace('{p}', lbName));
  $('#lightbox').hidden = false;
  document.body.style.overflow = 'hidden';
  lbGo(0);
}
/* 单段直载原图：缩略图/-t.webp 有时比原图还大，先缩略后原图的两段加载反而更慢；
   直接一次加载原图，去掉"高清原图加载中"提示。快速翻页用 token 丢弃旧请求。 */
function lbGo(i){
  lbIdx = (i + lbList.length) % lbList.length;
  const token = ++lbToken;
  const img = $('#lbImg');
  img.classList.add('lb-loading');
  img.style.animation = 'none'; void img.offsetWidth; img.style.animation = '';
  $('#lbTitle').textContent = lbName;
  $('#lbCount').textContent = (lbIdx + 1) + ' / ' + lbList.length;
  const strip = $('#lbStrip'); strip.innerHTML = '';
  lbThumbs.forEach((f, j) => {
    const t = document.createElement('img');
    t.src = srcOf(f);
    t.className = j === lbIdx ? 'active' : '';
    t.addEventListener('click', () => lbGo(j));
    strip.appendChild(t);
  });
  const act = strip.children[lbIdx];
  if (act) act.scrollIntoView({block:'nearest', inline:'center'});
  img.onload = img.onerror = () => { if (token === lbToken) img.classList.remove('lb-loading'); };
  img.src = srcOf(lbList[lbIdx]);   /* 一次直载原图，不再先缩略图 */
}
function closeLb(){ const lb = $('#lightbox'); if (lb) lb.hidden = true; document.body.style.overflow = ''; }
const lightbox = $('#lightbox');
if (lightbox) {
  const lbClose = $('#lbClose'); if (lbClose) lbClose.addEventListener('click', closeLb);
  const lbPrev = $('#lbPrev'); if (lbPrev) lbPrev.addEventListener('click', () => lbGo(lbIdx - 1));
  const lbNext = $('#lbNext'); if (lbNext) lbNext.addEventListener('click', () => lbGo(lbIdx + 1));
  lightbox.addEventListener('click', e => { if (e.target.id === 'lightbox' || e.target.classList.contains('lb-stage')) closeLb(); });
  const lbQuote = $('#lbQuote');
  if (lbQuote) lbQuote.addEventListener('click', () => {
    const st = CAT2STYLE[lbCat] || 'rigid';
    closeLb();
    const btn = document.querySelector('.style-card[data-style="' + st + '"]');
    if (btn) btn.click();
    setTimeout(() => { const q = $('#quote'); if (q) q.scrollIntoView({ behavior: 'smooth' }); }, 80);
  });
  document.addEventListener('keydown', e => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') lbGo(lbIdx - 1);
    if (e.key === 'ArrowRight') lbGo(lbIdx + 1);
  });
}

/* ---------------- Init ---------------- */
const initPrint = $('#printSel'), initFin = $('#finSel'), initRange = $('#qtyRange');
if (initPrint) state.printSel = initPrint.value;
if (initFin) state.finSel = initFin.value;
if (initRange) initRange.value = qtyToSlider(state.qty);
applyLang(lang, false);
updateQuote(false);
