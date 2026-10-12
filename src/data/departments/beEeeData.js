import { Cpu, Wrench, FlaskConical, Zap, Award, Settings, CircuitBoard, Wind, Terminal, Building2 } from 'lucide-react'
import eeeBalajiImage from '../../assets/Faculity/eee/balaji.webp'
import eeeDineshImage from '../../assets/Faculity/eee/dinesh.webp'
import eeeDivyaImage from '../../assets/Faculity/eee/divya.webp'
import eeeGowriSankarImage from '../../assets/Faculity/eee/gowri_sankar.webp'
import eeeKalpanadeviImage from '../../assets/Faculity/eee/kalpanadevi.webp'
import eeeKamatchiKannanImage from '../../assets/Faculity/eee/kamatchi_kannan.webp'
import eeeMunirajImage from '../../assets/Faculity/eee/muniraj.webp'
import eeeRekhaSImage from '../../assets/Faculity/eee/rekha_s.webp'
import eeeJagadeeshrajaImage from '../../assets/Faculity/eee/jagadeeshraja.webp'
import eeeKarthikeyanImage from '../../assets/Faculity/eee/karthikeyan.webp'
import eeeKathiresanImage from '../../assets/Faculity/eee/kathiresan.webp'
import eeeMadhanrajImage from '../../assets/Faculity/eee/madhanraj.webp'
import eeeManjulaImage from '../../assets/Faculity/eee/manjula.webp'
import eeeMurthyImage from '../../assets/Faculity/eee/murthy.webp'
import eeePrasathMImage from '../../assets/Faculity/eee/prasath_m.webp'
import eeeRajeswariImage from '../../assets/Faculity/eee/rajeswari.webp'
import eeeRajkumarImage from '../../assets/Faculity/eee/rajkumar.webp'
import eeeRekhaPImage from '../../assets/Faculity/eee/rekha_p.webp'
import eeeSrinithiImage from '../../assets/Faculity/eee/srinithi.webp'
import eeeHemalathaImage from '../../assets/Faculity/eee/hemalatha.webp'
import eeeSuganImage from '../../assets/Faculity/eee/sugan.webp'
import eeeBanner from '../../assets/academics/departments/eee_banner.png'
import droneProjectImg from '../../assets/eee/AI-Based Smart Drone.png'
import coolerProjectImg from '../../assets/eee/Green Breeze Cooler.png'
import trolleyProjectImg from '../../assets/eee/Smart Shopping Trolley.png'
import soilProjectImg from '../../assets/eee/Soil Testing Kit.png'
import weatherProjectImg from '../../assets/eee/Weather Monitoring Station.png'
import attendanceProjectImg from '../../assets/eee/Automatic Students.png'
import jacketProjectImg from '../../assets/eee/Defense Jacket (Soldier Health & Tracking System).png'
import safetyWatchProjectImg from '../../assets/eee/Affordable Analog Safety.png'
import energyMeterProjectImg from '../../assets/eee/Smart Energy Meter.png'

export const beEeeData = {
  name: 'B.E Electrical & Electronics Engineering',
    short: 'Electrical & Electronics',
    bannerImage: eeeBanner,
    bannerDescription: 'Powering Progress.',
    duration: '4 Years (8 Semesters)',
    intake: 120,
    affiliation: 'Anna University',
    accreditation: 'NBA Accredited',
    placement: '89%',
    avgPackage: '4.2 LPA',
    topPackage: '15 LPA',
    icon: Zap,
    color: '#18357a',
    tagline: 'Powering Progress.',
    overview: [
      "Established in 2009, the Department of Electrical and Electronics Engineering (EEE) at Knowledge Institute of Technology (KIOT) carries a distinguished legacy of technical excellence and industry-focused education. The department is NBA-accredited and recognized as a premier Anna University Research Centre, dedicated to producing technically competent engineers with exemplary skills and ethical values. The department has evolved its academic offerings to meet future industrial requirements, offering a B.E. in Electrical and Electronics Engineering, M.E. in Power Electronics and Drives, and Ph.D. Programs in specialized research domains.",
      "The curriculum is built on a robust Outcome-Based Education (OBE) philosophy, emphasizing three specialized Industry Verticals: Power Electronics and EVs, Automotive Electronics, and Embedded Systems and IoT. Pedagogical innovations such as the \"Flipped Classroom\" model, \"Make-A-Product\" (Project-Based Learning), and Engineering Clinics ensure students gain rapid adaptability to emerging technologies.",
      "Supported by a faculty team with an average of 15+ years of experience, the department is a hub for innovation, with over 60+ indexed publications and multiple patents granted in fields like e-mobility and smart systems. Significant recent milestones include a ₹12.90 Lakh grant from AICTE-MODROBS for modernizing the Power Electronics lab for e-mobility powertrain design, international grants from IEEE PES (USA) for renewable energy workshops, the \"High Impact Department Award 2026\" conferred at the Higher Education Excellence Conclave, and the IEEE PES Student Branch Chapter being ranked in the Top 2 of the Madras Section and receiving the Best Student Chapter Award for 2024 and 2025.",
      "Through its vibrant research culture and global industry partnerships, the EEE department empowers students for impactful careers while advancing the frontiers of electrical and electronics engineering."
    ],
    vision: "To produce technically competent electrical and electronics engineers having exemplary skills with ethical and social values",
    mission: "To provide state-of-the art facilities in Electrical and Electronics Engineering for improving the learning environment and research activities\nTo continuously enrich the knowledge and skills of students towards the employment and creation of innovative products for society\nTo develop ethical, social-valued and entrepreneurship skilled Electrical and Electronics Engineers.",
    peo: "PEO – 1: Succeed in the areas of Electrical and Electronics Engineering and other diverse fields by utilizing the fundamental knowledge of engineering, analytical and creative skills\n\nPEO – 2: Design, simulate and develop new innovative products and systems in multi-disciplinary fields by applying life-long learning skill and modern tools handling ability\n\nPEO – 3: Demonstrate communication skill, leadership qualities, ethics and team work, and exhibit social responsibilities",
    pso: "PSO – 1: Apply current technologies in Embedded System Design for providing solution to real world problems through smart product development\n\nPSO – 2: Design, develop and implement software based automated system in the field of Electrical Power and Energy to meet out the demands of society and industry\n\nPSO – 3: Analyse and diagnose the faults and defects in electrical devices and systems for Energy Management",
    po: "PO1: Engineering Knowledge: Apply knowledge of mathematics, natural science, computing, engineering fundamentals and an engineering specialization as specified in WK1 to WK4 respectively to develop to the solution of complex engineering problems.\n\nPO2: Problem Analysis: Identify, formulate, review research literature and analyze complex engineering problems reaching substantiated conclusions with consideration for sustainable development. (WK1 to WK4)\n\nPO3: Design/Development of Solutions: Design creative solutions for complex engineering problems and design/develop systems/components/processes to meet identified needs with consideration for the public health and safety, whole-life cost, net zero carbon, culture, society and environment as required. (WK5)\n\nPO4: Conduct Investigations of Complex Problems: Conduct investigations of complex engineering problems using research-based knowledge including design of experiments, modelling, analysis & interpretation of data to provide valid conclusions. (WK8).\n\nPO5: Engineering Tool Usage: Create, select and apply appropriate techniques, resources and modern engineering & IT tools, including prediction and modelling recognizing their limitations to solve complex engineering problems. (WK2 and WK6)\n\nPO6: The Engineer and The World: Analyze and evaluate societal and environmental aspects while solving complex engineering problems for its impact on sustainability with reference to economy, health, safety, legal framework, culture and environment. (WK1, WK5, and WK7).\n\nPO7: Ethics: Apply ethical principles and commit to professional ethics, human values, diversity and inclusion; adhere to national & international laws. (WK9)\n\nPO8: Individual and Collaborative Team work: Function effectively as an individual, and as a member or leader in diverse/multi-disciplinary teams.\n\nPO9: Communication: Communicate effectively and inclusively within the engineering community and society at large, such as being able to comprehend and write effective reports and design documentation, make effective presentations considering cultural, language, and learning differences\n\nPO10: Project Management and Finance: Apply knowledge and understanding of engineering management principles and economic decision-making and apply these to one’s own work, as a member and leader in a team, and to manage projects and in multidisciplinary environments.\n\nPO11: Life-Long Learning: Recognize the need for, and have the preparation and ability for i) independent and life-long learning ii) adaptability to new and emerging technologies and iii) critical thinking in the broadest context of technological change.",
    whyChoose: ['Power sector demand', 'EV engineering labs'],
    curriculum: [{ year: 'Year 1', semesters: ['Electrical Machines', 'Digital Systems'] }],
    faculty: [
      { name: 'Dr. Kamatchi Kannan V', designation: 'Professor & HOD', qualification: 'B.E. (EEE)., M.E., (PED)., PhD. (EE)', specialization: 'Power Electronics and Drives', phone: '9944374946', email: 'hod.eee@kiot.ac.in', rating: 5.0, association: 'Regular', image: eeeKamatchiKannanImage },
      { name: 'Dr. Muniraj C', designation: 'Professor & Director - Academics', qualification: 'B.E. (EEE)., M.E. (PED)., Ph.D. (EE)', specialization: 'High Voltage Engineering', phone: '7708082555', email: 'directoracademics@kiot.ac.in', rating: 5.0, association: 'Regular', image: eeeMunirajImage },
      { name: 'Dr. Kalpana Devi S', designation: 'Assoc. Prof. & Director - CDDA', qualification: 'B.E. (EEE)., M.E. (PC&I)., Ph.D. (EE)', specialization: 'Process Control & Instrumentation', phone: '8248488937', email: 'skeee@kiot.ac.in', rating: 4.9, association: 'Regular', image: eeeKalpanadeviImage },
      { name: 'Dr. Gowri Shankar P A', designation: 'Associate Professor', qualification: 'B.E. (EEE)., M.E. (C&I)., Ph.D. (EE)', specialization: 'Nanoelectronics, Nanomaterials and Sensor', phone: '9894569383', email: 'pagseee@kiot.ac.in', rating: 4.9, association: 'Regular', image: eeeGowriSankarImage },
      { name: 'Mr. Murthy S E', designation: 'Assistant Professor', qualification: 'B.E. (EEE)., M.E. (PED)', specialization: 'Power Electronics & Drives', phone: '9790556454', email: 'semeee@kiot.ac.in', rating: 4.8, association: 'Regular', image: eeeMurthyImage },
      { name: 'Ms. Divya N', designation: 'Assistant Professor', qualification: 'B.E. (EEE)., M.E. (PED)', specialization: 'Power Electronics & Drives', phone: '9791997671', email: 'ndeee@kiot.ac.in', rating: 4.7, association: 'Regular', image: eeeDivyaImage },
      { name: 'Mr. Jagadeeshraja M', designation: 'Assistant Professor', qualification: 'B.E. (EEE)., M.E. (EST)', specialization: 'Embedded System Technologies', phone: '9994357829', email: 'mjeee@kiot.ac.in', rating: 4.7, association: 'Regular', image: eeeJagadeeshrajaImage },
      { name: 'Ms. Rekha P', designation: 'Assistant Professor', qualification: 'B.E. (EEE)., M.E. (VLSI)', specialization: 'VLSI Design', phone: '8248585144', email: 'preee@kiot.ac.in', rating: 4.7, association: 'Regular', image: eeeRekhaPImage },
      { name: 'Mr. Kathiresan R', designation: 'Assistant Professor', qualification: 'B.E. (EEE)., M.E. (VLSI)', specialization: 'VLSI Design', phone: '8870096447', email: 'rkeee@kiot.ac.in', rating: 4.7, association: 'Regular', image: eeeKathiresanImage },
      { name: 'Mr. Dhinesh B', designation: 'Assistant Professor', qualification: 'B.E. (EEE)., M.E. (PSE)', specialization: 'Power System Engineering', phone: '8237217971', email: 'bdeee@kiot.ac.in', rating: 4.6, association: 'Regular', image: eeeDineshImage },
      { name: 'Mr. Balaji P', designation: 'Assistant Professor', qualification: 'B.E. (EEE)., M.E. (PED)', specialization: 'Power Electronics & Drives', phone: '9994132044', email: 'pbeee@kiot.ac.in', rating: 4.6, association: 'Regular', image: eeeBalajiImage },
      { name: 'Mr. Madhanraj R', designation: 'Assistant Professor', qualification: 'B.E. (E&I)., M.E. (PED)', specialization: 'Power Electronics & Drives', phone: '9095070333', email: 'rmeee@kiot.ac.in', rating: 4.6, association: 'Regular', image: eeeMadhanrajImage },
      { name: 'Mr. Karthikeyan G', designation: 'Assistant Professor', qualification: 'B.E. (EEE)., M.E. (PED)., (Ph.D.)', specialization: 'Power Electronics and Drives', phone: '9600417541', email: 'gkeee@kiot.ac.in', rating: 4.7, association: 'Regular', image: eeeKarthikeyanImage },
      { name: 'Ms. Srinithi P', designation: 'Assistant Professor', qualification: 'B.E. (EEE)., M.E. (EST)', specialization: 'Embedded System Technologies', phone: '9865327459', email: 'pseee@kiot.ac.in', rating: 4.5, association: 'Regular', image: eeeSrinithiImage },
      { name: 'Mr. Rajkumar M', designation: 'Assistant Professor', qualification: 'B.E. (EEE)., M.E. (PSE)', specialization: 'Power System Engineering', phone: '9842398035', email: 'mrkeee@kiot.ac.in', rating: 4.6, association: 'Regular', image: eeeRajkumarImage },
      { name: 'Ms. Andril Alagusabai', designation: 'Assistant Professor', qualification: 'B.E. (EEE)., M.E. (EST)', specialization: 'Embedded System Technologies', phone: '9994522894', email: 'aaeee@kiot.ac.in', rating: 4.6, association: 'Regular' },
      { name: 'Mr. Sakthimani Rajendran', designation: 'Associate Professor of Practice', qualification: 'M.E., Ph.D.', experience: 'Teaching: 14.0 Yrs.', specialization: 'Electrical Engineering', email: 'sakthimanirajendran@kiot.ac.in', rating: 4.8, association: 'Regular', joiningDate: '25.07.2024' },
      { name: 'Dr. Rekha S', designation: 'Professor - Chemistry & HOD - S&H', qualification: 'M.Sc., M.Phil., Ph.D.', experience: 'Teaching: 14.10 Yrs.', specialization: 'Electro Chemistry', email: 'srchem@kiot.ac.in', rating: 5.0, association: 'Regular', joiningDate: '12.07.2010', publications: 'IJ: 06 & IC: 01 & NC: 01', image: eeeRekhaSImage, category: 'S&H' },
      { name: 'Ms. Manjula K V', designation: 'Assistant Professor - English', qualification: 'M.A., M.Phil.', experience: 'Teaching: 7.0 Yrs.', specialization: 'Feminine Literature', email: 'kvmeng@kiot.ac.in', rating: 4.7, association: 'Regular', joiningDate: '01.06.2018', publications: 'NC: 02', image: eeeManjulaImage, category: 'S&H' },
      { name: 'Mr. Prasath M', designation: 'Assistant Professor - Maths', qualification: 'M.Sc., M.Phil.', experience: 'Teaching: 17.6 Yrs.', specialization: 'Operation Research', email: 'mpmat@kiot.ac.in', rating: 4.8, association: 'Regular', joiningDate: '20.06.2013', publications: 'NC: 01', image: eeePrasathMImage, category: 'S&H' },
      { name: 'Ms. Rajeswari B', designation: 'Assistant Professor - Maths', qualification: 'M.Sc., M.Phil.', experience: 'Teaching: 16.4 Yrs.', specialization: 'Boolean Algebra', email: 'brmat@kiot.ac.in', rating: 4.8, association: 'Regular', joiningDate: '06.06.2012', publications: 'NC: 0', image: eeeRajeswariImage, category: 'S&H' },
      { name: 'Ms. Hemalatha Madhu', designation: 'Assistant Professor - English', qualification: 'B.A., M.A., M.Phil., NET.', specialization: 'English Literature', experience: 'Teaching: 5.0 Yrs.', email: 'mheng@kiot.ac.in', rating: 4.7, association: 'Regular', image: eeeHemalathaImage, category: 'S&H' },
      { name: 'Dr. Sugan S', designation: 'Associate Professor - Physics', qualification: 'B.Sc., M.Sc., Ph.D.', specialization: 'Physics Science', experience: 'Teaching: 5.0 Yrs.', publications: 'IJ: 05, IC: 03', rating: 4.8, association: 'Regular', image: eeeSuganImage, category: 'S&H' },
    ],
    labs: [
      {
        name: 'Industrial Linked Laboratories / COEs',
        equipments: [
          'Advanced Construction Management - L&T EduTech',
          'Automotive Technology - Ashok Leyland',
          'AI-driven Engineering Solutions - Creative Synergies Group',
          'CAD & Digital Manufacturing - Harita TechServ',
          'Energy Audit Centre - Sinetec Automation',
          'Embedded Technology - Firmware - American Megatrends International-AMI',
          'e-Yantra Robotics Lab - IIT – Bombay',
          'Software Defined Systems / ADAS with AUTOSAR - ANCIT / Harita Techserv',
          'Piping and Plant Design - Image Grafix',
          'Quality Engineering- Mech. - Nathan & Nathan Global Inc.',
          'Texas Instruments (TI) Innovation Lab - STEPS',
          'VLSI Testing & Post-Silicon Validation (PSV) - Tessolve Semiconductor',
          'Intelligent Elevator Systems and Industry 4.0 - KONE Elevators',
          'Industrial Automation: PLC & SCADA - GENN Automation',
          'Industry 4.0 - Delphi TVS',
          'CRM and HRM - ZOHO',
          'Japanese Language Centre - iTokyo'
        ],
        icon: Building2
      },

      
      {
        name: 'Engineering Practices Laboratory',
        incharge: 'Mrs. N. Divya, AP / EEE',
        technician: 'Mr. P. Munusamy, LT / EEE',
        equipments: [
          'Assorted Electronic Components',
          'Electrical measuring instruments',
          'Study purpose items: Iron box, fan with regulator, emergency lamp and Induction stove',
          'Arduino Microcontroller Board',
          'Megger (250V/500V)',
          'Power Tools: Range Finder, Digital Live-wire detector'
        ],
        icon: Wrench
      },
      {
        name: 'Circuits Theory Laboratory',
        incharge: 'Mr. M. Rajkumar, AP / EEE',
        technician: 'Mr. P. Munusamy, LT / EEE',
        equipments: [
          'Regulated Power Supply : (0–15)V DC',
          'Function Generator : 1 MHz',
          'Single Phase Energy Meter',
          'Oscilloscope : 20 MHz',
          'Digital Storage Oscilloscope : 20 MHz',
          'Circuit Simulation Software',
          'AC/DC – Voltmeters',
          'Intel dual core Desktop PC with 8GB RAM 500GB HDD'
        ],
        icon: Zap
      },
      {
        name: 'Electrical Machines Laboratory - I',
        incharge: 'Mr. G. Karthikeyan, AP / EEE',
        technician: 'Mr. P. Munusamy, LT / EEE',
        equipments: [
          'DC Series Motor / Generator',
          'DC Shunt Motor / Generator',
          'DC Compound Motor / Generator',
          'Three Phase Slip Ring Induction Motor',
          'Three Phase Synchronous Induction Motor',
          'Three Phase Alternator',
          'Three Phase Squirrel Cage Induction Motor',
          'Single Phase Induction Motor',
          'Tachometer',
          'Rectifier Unit'
        ],
        icon: Settings
      },
      {
        name: 'Electrical Machines Laboratory - II',
        incharge: 'Mr. R. Kathiresan, AP / EEE',
        technician: 'Mr. P. Munusamy, LT / EEE',
        equipments: [
          'Three Phase Slip Ring Induction Motor',
          'Single / Three Phase Loading Rheostat',
          'Single / Three Phase Auto Transformer',
          'Three Phase Loading Inductor',
          'Single / Three Phase Transformer',
          'Three Phase Synchronous Induction Motor',
          'BLDC Motor',
          'Three Phase Alternator',
          'Three Phase Synchronous Motor',
          'Capacitance Loading',
          'Three Phase Inductive Loading'
        ],
        icon: Zap
      },
      {
        name: 'Analog and Digital Electronics Laboratory',
        incharge: 'Mr. R. Madhan Raj & Mrs. P. Rekha, AP / EEE',
        technician: 'Mr. S. Ayyanar, LT / EEE',
        equipments: [
          'Cathode Ray Oscilloscope',
          'Function Generator',
          'Single Power Supply',
          'Dual Power Supply',
          'Decade Resistance Box',
          'Decade Capacitance Box',
          'Decade Inductance Box',
          'Rheostats',
          'EDC type DC Ammeter & Voltmeter',
          'Digital Multimeter',
          'Dual (0-30V) Power Supply',
          'Cathode Ray Oscilloscope : 30MHz',
          'IC Tester',
          'Computer with PSPICE Software',
          'Transformers / Auto Transformers',
          'Digital IC Trainer Kit'
        ],
        icon: CircuitBoard
      },
      {
        name: 'Control Systems Laboratory',
        incharge: 'Dr. P.A. Gowri Shankar, ASP / EEE',
        technician: 'Mr. P. Sakthivel, LT / EEE',
        equipments: [
          'HP Intel Core i7 3.00GHZ Processor, 16 GB SSD RAM, 512 GB SSD HDD',
          'ACER Veriton Series Intel Core i3 3.60GHZ Processor, 4 GB DDR3 RAM, 500GB HDD',
          'Keyboard & wired Mouse USB',
          '19.5" / 18.5" Monitors'
        ],
        icon: Settings
      },
      {
        name: 'Microcontroller and Interfacing Laboratory',
        incharge: 'Mr. R. Madhan Raj & Mrs. P. Rekha, AP / EEE',
        technician: 'Mr. S. Ayyanar, LT / EEE',
        equipments: [
          '8085 Microprocessor Trainer',
          '8051 Micro Controller Trainer Kit',
          '8255 / 8251 / 8259 Interface boards',
          '8279 Keyboard / Display Interface board',
          '8254 Timer Counter',
          'ADC and DAC Card',
          'AC & DC Motor with Controller',
          'Traffic Light Control System',
          'Stepper Motor'
        ],
        icon: Cpu
      },
      {
        name: 'Power Electronics Laboratory',
        incharge: 'Mr. S.E. Murthy, AP / EEE',
        technician: 'Mr. S. Ayyanar, LT / EEE',
        equipments: [
          'SCR, MOSFET, IGBT And TRIAC Trainer Kit',
          'Single Phase SCR based Half / Fully Controlled Converter',
          'MOSFET based Step Up / Down Choppers',
          'IGBT based Single / Three Phase PWM Inverter Module',
          'Switched Mode Power Converter Module',
          'SCR & TRIAC based Single Phase AC Controller',
          'Cyclo Converter Trainer Kit',
          'Single Phase Auto Transformer',
          'LCR Meter, Isolation Transformer and Rheostats'
        ],
        icon: Zap
      },
      {
        name: 'Power System Analysis Laboratory',
        incharge: 'Dr. P.A. Gowri Shankar, ASP / EEE',
        technician: 'Mr. P. Sakthivel, LT / EEE',
        equipments: [
          'HP Intel Core i7 3.00GHZ Processor, 16 GB SSD RAM, 512 GB SSD HDD',
          'ACER Veriton Series Intel Core i3 3.60GHZ Processor, 4 GB DDR3 RAM, 500GB HDD',
          'Keyboard & wired Mouse USB',
          '19.5" / 18.5" Monitors'
        ],
        icon: Terminal
      },
      {
        name: 'Renewable Energy Systems Laboratory',
        incharge: 'Mr. G. Karthikeyan, AP / EEE',
        technician: 'Mr. P. Sakthivel, LT / EEE',
        equipments: [
          '1 kW Solar PV training system with On grid and OFF grid Inverter',
          'Hybrid 100 W PV solar and 200W Micro wind Generator System',
          '1 kW Solar Emulator Hardware Trainer Kit',
          'Multimeter',
          'Wind Anemometer',
          'Digital Tachometer',
          'Exide Battery'
        ],
        icon: FlaskConical
      }
    ],
    patents: [
      {
        year: '2023-2024',
        data: [
          { sno: 1, inventors: 'Dr.V.Kamatchi Kannan, Dr.C.Muniraj, Kalpanadevi S, Divya N, Jagadeeshraja M, Rajkumar M', title: 'Next-Generation Electric Vehicle Charging Infrastructure: IOT-Enabled Energy Storage Management', type: 'Utility Patent', appNo: '202341040168A', date: '18.08.2023', status: 'Published' },
          { sno: 2, inventors: 'Dr.V.Kamatchi Kannan, Dr.C.Muniraj, Divya N', title: 'Smart Wearable Life Saver', type: 'Utility Patent', appNo: '202341057267A', date: '15.12.2023', status: 'Published' },
          { sno: 3, inventors: 'Dr.V.Kamatchi Kannan', title: 'Smart systems for efficient waste water management and recycling Prediction', type: 'Utility Patent', appNo: '202441011624A', date: '08.03.2024', status: 'Published' },
          { sno: 4, inventors: 'Dr.V.Kamatchi Kannan', title: 'An apparatus for monitoring the phase failure and overload', type: 'Utility Patent', appNo: '201841023898.00', date: '22.03.2024', status: 'Granted' },
          { sno: 5, inventors: 'Dr.V.Kamatchi Kannan', title: 'AI Based Electric And Manual Home Care Bed Cum Wheelchair', type: 'Design Patent', appNo: '411013-001', date: '10.05.2024', status: 'Granted' },
          { sno: 6, inventors: 'Dr.P.A.Gowri Shankar', title: 'Multi-Function Assistance Device for Visually Impaired People', type: 'Utility Patent', appNo: '202341084174.00', date: '05.01.2024', status: 'Published' },
          { sno: 7, inventors: 'N/A', title: 'IOT Based Street Cleaning Vehicle', type: 'Design Patent', appNo: '387875-001', date: '23.08.2023', status: 'Granted' },
          { sno: 8, inventors: 'N/A', title: 'Solar Wireless Electric Vehicle Charging System', type: 'Design Patent', appNo: '387219-001', date: '13.09.2023', status: 'Granted' },
          { sno: 9, inventors: 'Mr.S.E.Murthy & Mr.R.Kathiresan', title: 'A Three Phase Multilevel Inverter Cascaded By three Two Level and Two Single Phase Boosted H Bridge Inverters', type: 'Utility Patent', appNo: '202341065452A', date: '06.10.2023', status: 'Published' },
          { sno: 10, inventors: 'Mr.R.Madhanraj', title: 'Underwater Heads Up Display Helmet', type: 'Design Patent', appNo: '393410-001', date: '04.04.2024', status: 'Granted' },
        ]
      },
      {
        year: '2021-2022',
        data: [
          { sno: 11, inventors: 'Dr.C.Muniraj', title: 'Use of 5G IoT Network to Handle Moving Objects in a Smart Environment', type: 'Design Patent', appNo: '202241019214', date: '15.04.2022', status: 'Published' }
        ]
      }
    ],
    placementStats: { placed: '89%', avg: '4.2 LPA', top: '15 LPA', companies: '40+' },
    fundedProjectSections: [
      {
        id: 'govt-grants',
        type: 'govt',
        title: 'I. Government R&D, Startup & Institutional Grants',
        badge: 'Government Grants',
        headers: ['Sl. No.', 'Funding Scheme / Grant Name', 'Funding Agency', 'Project Title', 'Amount Sanctioned', 'Academic Year'],
        data: [
          {
            sno: 1,
            scheme: 'DST Ignition Grant Scheme',
            agency: 'Department of Science and Technology (DST)',
            title: 'Funding to facilitate technological innovation and prototype development for student startup "DroneTribes".',
            amount: '₹3,00,000',
            year: 'AY 2025-26'
          },
          {
            sno: 2,
            scheme: 'AICTE-MODROBS',
            agency: 'All India Council for Technical Education (AICTE)',
            title: 'Modernization of the Power Electronics and Drives Laboratory with emphasis on e-Mobility powertrain design and testing.',
            amount: '₹12,90,000',
            year: 'AY 2024-25'
          },
          {
            sno: 3,
            scheme: 'AICTE Institutional Sponsor',
            agency: 'All India Council for Technical Education (AICTE)',
            title: 'Financial support for organizing 02 National Conferences and 02 Faculty Development Programs (FDPs).',
            amount: '₹3,50,000',
            year: 'AY 2024-25'
          },
          {
            sno: 4,
            scheme: 'IEI R&D Grant-in-Aid Scheme',
            agency: 'The Institution of Engineers (India)',
            title: 'UG R&D Project: "AI-Based Predictive Maintenance and Cotton Fiber Collection System Using Raspberry Pi for Spinning Mills".',
            amount: '₹40,000',
            year: 'AY 2026-27'
          },
          {
            sno: 5,
            scheme: 'TNSCST Student Project Scheme',
            agency: 'Tamil Nadu State Council for Science and Technology (TNSCST)',
            title: 'Student prototype design: "Defense Jacket - Soldier Health Monitoring and Position Tracking System".',
            amount: '₹7,500',
            year: 'AY 2022-23'
          },
          {
            sno: 6,
            scheme: 'TNSCST Student Project Scheme',
            agency: 'Tamil Nadu State Council for Science and Technology (TNSCST)',
            title: 'Research project: "Pure Spines".',
            amount: '₹7,500',
            year: 'AY 2021-22'
          }
        ]
      },
      {
        id: 'industry-consultancy',
        type: 'industry',
        title: 'II. Industry-Sponsored Research & Consultancy Funding',
        badge: 'Industry & Consultancy',
        headers: ['Sl. No.', 'Sponsoring Industry / Organization', 'Type of Work', 'Project Title', 'Amount Generated', 'Academic Year'],
        data: [
          {
            sno: 1,
            industry: 'KS Consultancy / Landrotics Solutions Pvt. Ltd.',
            type: 'Industrial Consultancy',
            title: 'BLDC Motor Testing and Performance Analysis.',
            amount: '₹1,61,945',
            year: 'AY 2023-24'
          },
          {
            sno: 2,
            industry: 'Spintec Enterprises Private Limited',
            type: 'Industrial Consultancy',
            title: 'CNC machine Mechanical Product Quality Analyzer & Workstation Illumination and Noise Survey.',
            amount: '₹1,53,400',
            year: 'AY 2023-24'
          },
          {
            sno: 3,
            industry: 'Landrotics Solutions',
            type: 'Sponsored Research',
            title: 'Designing a Drone Thrust Analyzer.',
            amount: '₹54,498',
            year: 'AY 2023-24'
          },
          {
            sno: 4,
            industry: 'Sri Ayyanarappan Traders',
            type: 'Industrial Energy Audit',
            title: 'Energy Audit in Handloom Machines.',
            amount: '₹50,000',
            year: 'AY 2023-24'
          },
          {
            sno: 5,
            industry: 'Silicon Systems',
            type: 'Sponsored Research',
            title: 'Performance Analysis and Design enhancement of BLDC motor.',
            amount: '₹50,000',
            year: 'AY 2021-22'
          },
          {
            sno: 6,
            industry: 'United Spinning Mills',
            type: 'Prototype Development',
            title: 'Design of Cotton Fiber Collector',
            amount: '₹17,700',
            year: 'AY 2023-24'
          },
          {
            sno: 7,
            industry: 'Tagros Chemical India',
            type: 'Industrial Energy Audit',
            title: 'Energy Audit consultancy.',
            amount: '₹10,000',
            year: 'AY 2023-24'
          }
        ]
      },
      {
        id: 'society-funds',
        type: 'society',
        title: 'III. Professional Societies & Chapter Development Funds',
        badge: 'Societies & Chapter Funds',
        headers: ['Sl. No.', 'Funding Scheme / Award Name', 'Funding Body / Society', 'Project Title', 'Amount Sanctioned', 'Academic Year'],
        data: [
          {
            sno: 1,
            scheme: 'IEEE PES USA MDI Fund',
            agency: 'IEEE PES USA Headquarters',
            title: 'Organizing a two-day workshop: "IEEE STEM Innovation Program: Renewable Energy and Smart Systems for Next-Gen Engineers".',
            amount: '$1,240 USD',
            year: 'AY 2025-26'
          },
          {
            sno: 2,
            scheme: 'IEEE PES Chapter Funding (HPSBCP)',
            agency: 'IEEE PES',
            title: 'Chapter Program Funding awarded to the student branch for regional performance rankings.',
            amount: '$325 USD',
            year: 'AY 2026-27'
          }
        ]
      }
    ],
    fundedProjects: [
      {
        sno: 1,
        title: 'Funding to facilitate technological innovation and prototype development for student startup "DroneTribes".',
        agency: 'Department of Science and Technology (DST) - Ignition Grant Scheme',
        amount: '₹3,00,000',
        period: 'AY 2025-26',
        year: 'AY 2025-26',
        distinction: 'Sanctioned',
        level: 'National',
        faculty: 'Department of EEE / DroneTribes'
      },
      {
        sno: 2,
        title: 'Modernization of the Power Electronics and Drives Laboratory with emphasis on e-Mobility powertrain design and testing.',
        agency: 'All India Council for Technical Education (AICTE) - MODROBS',
        amount: '₹12,90,000',
        period: 'AY 2024-25',
        year: 'AY 2024-25',
        distinction: 'Sanctioned',
        level: 'National',
        faculty: 'Department of EEE'
      },
      {
        sno: 3,
        title: 'Financial support for organizing 02 National Conferences and 02 Faculty Development Programs (FDPs).',
        agency: 'All India Council for Technical Education (AICTE) - Institutional Sponsor',
        amount: '₹3,50,000',
        period: 'AY 2024-25',
        year: 'AY 2024-25',
        distinction: 'Sanctioned',
        level: 'National',
        faculty: 'Department of EEE'
      },
      {
        sno: 4,
        title: 'UG R&D Project: "AI-Based Predictive Maintenance and Cotton Fiber Collection System Using Raspberry Pi for Spinning Mills".',
        agency: 'The Institution of Engineers (India) - IEI R&D Grant-in-Aid Scheme',
        amount: '₹40,000',
        period: 'AY 2026-27',
        year: 'AY 2026-27',
        distinction: 'Sanctioned',
        level: 'National',
        faculty: 'Department of EEE'
      },
      {
        sno: 5,
        title: 'Student prototype design: "Defense Jacket - Soldier Health Monitoring and Position Tracking System".',
        agency: 'Tamil Nadu State Council for Science and Technology (TNSCST) - Student Project Scheme',
        amount: '₹7,500',
        period: 'AY 2022-23',
        year: 'AY 2022-23',
        distinction: 'Sanctioned',
        level: 'State',
        faculty: 'Department of EEE'
      },
      {
        sno: 6,
        title: 'Research project: "Pure Spines".',
        agency: 'Tamil Nadu State Council for Science and Technology (TNSCST) - Student Project Scheme',
        amount: '₹7,500',
        period: 'AY 2021-22',
        year: 'AY 2021-22',
        distinction: 'Sanctioned',
        level: 'State',
        faculty: 'Department of EEE'
      },
      {
        sno: 7,
        title: 'Organizing a two-day workshop: "IEEE STEM Innovation Program: Renewable Energy and Smart Systems for Next-Gen Engineers".',
        agency: 'IEEE PES USA Headquarters - MDI Fund',
        amount: '$1,240 USD',
        period: 'AY 2025-26',
        year: 'AY 2025-26',
        distinction: 'Sanctioned',
        level: 'International',
        faculty: 'Department of EEE / IEEE Student Branch'
      },
      {
        sno: 8,
        title: 'Chapter Program Funding awarded to the student branch for regional performance rankings.',
        agency: 'IEEE PES - Chapter Funding (HPSBCP)',
        amount: '$325 USD',
        period: 'AY 2026-27',
        year: 'AY 2026-27',
        distinction: 'Sanctioned',
        level: 'International',
        faculty: 'Department of EEE / IEEE Student Branch'
      }
    ],
    studentProjects: [
      {
        sno: 1,
        title: 'Funding to facilitate technological innovation and prototype development for student startup "DroneTribes".',
        mentor: 'Student Startup "DroneTribes" / Dept. of EEE',
        agency: 'DST Ignition Grant Scheme',
        grant: '3,00,000',
        amount: '₹3,00,000',
        year: 'AY 2025-26'
      },
      {
        sno: 2,
        title: 'UG R&D Project: "AI-Based Predictive Maintenance and Cotton Fiber Collection System Using Raspberry Pi for Spinning Mills".',
        mentor: 'UG Student Team / Dept. of EEE',
        agency: 'IEI R&D Grant-in-Aid Scheme',
        grant: '40,000',
        amount: '₹40,000',
        year: 'AY 2026-27'
      },
      {
        sno: 3,
        title: 'Student prototype design: "Defense Jacket - Soldier Health Monitoring and Position Tracking System".',
        mentor: 'Student Team / Dept. of EEE',
        agency: 'TNSCST Student Project Scheme',
        grant: '7,500',
        amount: '₹7,500',
        year: 'AY 2022-23'
      },
      {
        sno: 4,
        title: 'Research project: "Pure Spines".',
        mentor: 'Student Team / Dept. of EEE',
        agency: 'TNSCST Student Project Scheme',
        grant: '7,500',
        amount: '₹7,500',
        year: 'AY 2021-22'
      }
    ],
    studentProjectInnovations: [
      {
        id: 1,
        title: 'AI-Based Smart Drone',
        team: 'Guna P, Dharanieesh A, Mathankumar L, and Arumugam M',
        image: droneProjectImg
      },
      {
        id: 2,
        title: 'Green Breeze Cooler',
        team: 'Nagakeerthiga R and Priyanka SS',
        image: coolerProjectImg
      },
      {
        id: 3,
        title: 'Smart Shopping Trolley',
        team: 'Lokesh and Ishwawariya',
        image: trolleyProjectImg
      },
      {
        id: 4,
        title: 'Soil Testing Kit',
        team: 'Deepak J, Ranjithkumar J B and Akash',
        image: soilProjectImg
      },
      {
        id: 5,
        title: 'Weather Monitoring Station',
        team: 'Tharuneswaran S R, Kamalesh S K, Kavin E, Shivasurya K A',
        image: weatherProjectImg
      },
      {
        id: 6,
        title: 'Automatic Students Counting and Attendance System',
        team: 'Mahizha and Deepak J',
        image: attendanceProjectImg
      },
      {
        id: 7,
        title: 'Defense Jacket (Soldier Health & Tracking System)',
        team: 'Vidhyadhran & Team',
        image: jacketProjectImg
      },
      {
        id: 8,
        title: 'Affordable Analog Safety Watch with Instant SOS',
        team: 'Kaarthick Krishna, Sachin J P, DevKrishna, and Swathyshree',
        image: safetyWatchProjectImg
      },
      {
        id: 9,
        title: 'Smart Energy Meter',
        team: 'Ashwin Sivakumar, Pradheeba C, Roopika S, Naveen C, and Padmashree S',
        image: energyMeterProjectImg
      }
    ],
    consultancyProjects: [
      {
        sno: 1,
        industry: 'KS Consultancy / Landrotics Solutions Pvt. Ltd.',
        type: 'Industrial Consultancy',
        title: 'BLDC Motor Testing and Performance Analysis.',
        amount: '₹1,61,945',
        period: 'AY 2023-24',
        year: 'AY 2023-24'
      },
      {
        sno: 2,
        industry: 'Spintec Enterprises Private Limited',
        type: 'Industrial Consultancy',
        title: 'CNC machine Mechanical Product Quality Analyzer & Workstation Illumination and Noise Survey.',
        amount: '₹1,53,400',
        period: 'AY 2023-24',
        year: 'AY 2023-24'
      },
      {
        sno: 3,
        industry: 'Landrotics Solutions',
        type: 'Sponsored Research',
        title: 'Designing a Drone Thrust Analyzer.',
        amount: '₹54,498',
        period: 'AY 2023-24',
        year: 'AY 2023-24'
      },
      {
        sno: 4,
        industry: 'Sri Ayyanarappan Traders',
        type: 'Industrial Energy Audit',
        title: 'Energy Audit in Handloom Machines.',
        amount: '₹50,000',
        period: 'AY 2023-24',
        year: 'AY 2023-24'
      },
      {
        sno: 5,
        industry: 'Silicon Systems',
        type: 'Sponsored Research',
        title: 'Performance Analysis and Design enhancement of BLDC motor.',
        amount: '₹50,000',
        period: 'AY 2021-22',
        year: 'AY 2021-22'
      },
      {
        sno: 6,
        industry: 'United Spinning Mills',
        type: 'Prototype Development',
        title: 'Design of Cotton Fiber Collector',
        amount: '₹17,700',
        period: 'AY 2023-24',
        year: 'AY 2023-24'
      },
      {
        sno: 7,
        industry: 'Tagros Chemical India',
        type: 'Industrial Energy Audit',
        title: 'Energy Audit consultancy.',
        amount: '₹10,000',
        period: 'AY 2023-24',
        year: 'AY 2023-24'
      }
    ]
};
