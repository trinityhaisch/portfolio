/**
 * Project data file
 * 
 * To add a new project:
 * 1. Add a new object to the projects array
 * 2. Include: id, title, description, image (optional), tags, and any links
 * 3. The id will be used in the URL (e.g., /projects/my-project-id)
 * 
 * To add project images:
 * 1. Place images in the /public/images/projects/ directory
 * 2. Reference them as: '/images/projects/your-image.jpg'
 * 3. Or use external URLs for images hosted elsewhere
 */

export type ProjectSection =
  | { type: 'text'; content: string }
  | { type: 'image'; src: string; caption?: string }
  | { type: 'video'; youtubeId: string; caption?: string }

export interface Project {
  id: string
  title: string
  description: string
  image?: string[]        // keep for ProjectCard thumbnail
  tags: string[]
  githubUrl?: string
  liveUrl?: string
  reportUrl?: string
  details?: string        // optional fallback if no sections
  sections?: ProjectSection[]  // ordered blocks: text, image, text, etc.
}

export const projects: Project[] = [
  {
    id: 'project-1',
    title: 'EMG Bionic Hand',
    description: 'Design and assembled an upper arm EMG prosthetic ',
    image: ['/images/hand.jpg'],
    tags: ['Biomedical', 'Prosthetics', 'Arduino', 'CAD'],
    sections: [
      { type: 'text', content: "Out of interest in prosthetics, I designed a bionic hand that can be actuated by EMG signals. I learned about biosensors, prototyping, fabrication and a lot of troubleshooting. I enjoyed exploring different ways to represent the anatomy of a human hand through 3D printed parts. " },
      { type: 'image', src: '/images/hand.jpg', caption: 'The bionic hand, showing the finger articulation system and EMG sensors.' },
      { type: 'image', src: '/images/handprogress.jpg', caption: 'Testing the first assembled finger joints' },
      { type: 'text', content: 'Using CAD, I designed joints, hand, and forearm. I implemetned a pulley actuation system drive by servos to move the fingers.' },
      { type: 'image', src: '/images/progress.jpg', caption: 'Assembling the 3D printed parts' },
      { type: 'video', youtubeId: 'K6ESFWITWqY?si=KuCU3CZFdVLVYiD_', caption: 'Testing the actuation system of the hand with EMG' },
      // add more images or text blocks in any order
    ]
  },
  {
    id: 'project-8',
    title: 'Machine Learning Drone',
    description: 'Principals of Integrated Engineering final project: Vlogging drone',
    image: ['/images/sideview.JPG'],
    tags: ['CAD', 'Python', 'Integration'],
    githubUrl: 'https://github.com/aeveical/vlogging-drone',
    liveUrl:'https://aeveical.github.io/pie-2025-03/index.html',

    sections: [
      {type: 'text', content: "I collaborated with a team of five to develop a machine-learning-powered drone using a custom-trained YOLOv11 detection model. Our goal was to make a functional drone from scratch which could be controlled with a simple remote control but also work autonomously by tracking aperson and autonomously pathing to keep this person in frame at all times. Our motivations include our passion for drones and videography as well as wanting to work on something that is challenging. We were searching for a project to do that could implement computer vision, as it is a field we are all interested in. The drone integrates an NVIDIA Jetson Orin for onboard computing and a Pixhawk 2.4.8 flight controller, allowing it to autonomously identify and track a target. I trained the YOLOv11 model to improve detection accuracy by restricting identification parameters to a single class (person) and implemented the model on the Jetson for real-time processing." },
      {type:'text',content: 'After some sketches we decided on a quadcopter with a coffin shape as that design could balance out the center of mass and efficiently house all our electronics. The drones max weight is 2.4kg so we designed the drone chassis to pack each component inside with minimum extraneous space, which meant that wire management was difficult as we had little tolerance for wires lengths. The battery resides underneath the drone for weight balance and easy access since we need to recharge it frequently.'}, 
      {type: 'image', src: '/images/sketches.png', caption: 'First sketches of the drone' },
      {type:'text',content: 'I designed structural components for the drone in CAD and performed FEA to verify that the structures could withstand impact loads with a FOS of 2. I implemented thermal management feature in the chassis the reduced internal operating temperatures by 40%. I added a mount for a 390 LiDAR sensor to increase the autonomous ability of the drone.' },
      {type: 'image', src: '/images/dronecad1.png', caption: 'The CAD model of the drone' },
      {type: 'image', src: '/images/dronecad.png', caption: 'The model of the drone with all components' },
      {type: 'image', src: '/images/assembly1.jpg', caption: 'Upper and lower parts of the drone'},
      {type: 'text', content: 'I worked in python with a custom YOLOV11 algorithm to do frame by frame object detection analysis to identify only a single person when multiple people are in frame. Allowing the drone to track and stay with its target with 100% accuracy.'},
      {type: 'image', src: '/images/livefeed.png', caption: 'Team photo taken on the drone from the live feed with singles person dectection implemented'}
    ]  
  },
  {
    id: 'project-2',
    title: 'Electric Rollerblades',
    description: ' Designed and built rollerblade frame and integrated electrical components to make electric rollerblades',
    image: ['/images/rollerflick.png'],
    tags: ['CAD', 'Integration'],
    sections: [
      { type: 'text', content: "I have been rollerblading since I was eight and always wanted to build a pair of electric rollerblades. I needed design a custom frame that was durable enough to withstand the force of human weight along with vibrations from moving along the ground and house the wheel motors." },
      { type: 'image', src: '/images/rollersketch.png', caption: 'Sketch of the frame' },
      { type: 'text', content: "I designed a unique frame that could house a hub motor in the rear and used a trinity mount for its 3 point stabability and control. The frame was designed to be lightweight and easy to manufacture. I added captive nut slots for attaching the wheels. I built the rollerblades using woodshop, FDM printing, and other fabrication techniques." },
      { type: 'image', src: '/images/rollerbladeframecad.png', caption: 'CAD model of the rollerblade frame' },
      { type: 'text', content: 'I used two hub motors connected to an ESC to control the rollerblades. The system is powered by a battery that I designed housing and a pouch for. The final system can reach speeds up to ~15 mph.' },
      { type: 'image', src: '/images/rollerblades.png', caption: 'Final assembly of the rollerblades' },
    ]
  },
  {
    id: 'project-7',
    title: 'Computer Vision Video Game',
    description: 'Created a boxing video game in python that uses computer vision as a controller',
    image: ['/images/boxatron.png'],
    tags: ['Python', 'OpenCV','Pygame'],
    githubUrl: 'https://github.com/olincollege/boxatron',
    liveUrl:'https://special-adventure-prl7y5j.pages.github.io/',
    sections: [
      { type: 'text', content: "Inspired by the classic Wii Sports Boxing game, I set out to create a boxing video game that uses computer vision as a controller" },
      { type: 'image', src: '/images/boxatron.png', caption: 'The completed video game showing the computer vision controller.' },
      { type: 'text', content: 'I used OpenCV computer vision to track red and blue objects as the gloves so the user can physically punch and block. I used a frame by frame size analysis to determine if the users hand is rapidly approaching the camera which would detect that as a punch. I used Pygame to create the game window and keyboard controls.' },
      { type: 'video', youtubeId: 'DCyH_2mRtqA?si=yPgrDKDsGhc2B1oZ', caption: 'Video game description and demo' },
    ]  
  },

  {
    id: 'project-3',
    title: 'Line Following Robot',
    description: 'Principals of Integrated Engineering project: build a robot that can follow a line',
    image: ['/images/robot.jpg' ],
    tags: ['Integration', 'CAD', 'MATLAB',],
    sections: [
      { type: 'text', content: "I created a line following robot that uses a live tuned PID controller to follow an obstacle course that included sharp turns. We used an Arduino Uno R4 for the microcontroller." },
      { type: 'image', src: '/images/linerobotcad.png', caption: 'The CAD model of the line following robot' },
      { type: 'text', content: 'I designed a custom chassis for a line follower robot that could house 5 IR sensors, an arduino, a motorshield, and two gearboxes. The mechanical design for the robot was simple and the 3D printed chassis was designed to house electronics and be lightweight. I used MATLAB to tune the PID controller to follow the line and avoid obstacles.' },
      { type: 'image', src: '/images/linebot_circut.png', caption: 'Electrical schematic of the line following robot' },
      { type: 'video', youtubeId: 'gddeJo4nk_E?si=r9YmJzKe7ug302SZ', caption: 'Demo of the line following robot' },
    ]
  },

  {
    id: 'project-9',
    title: '3D Scanner',
    description: 'Principals of Integrated Engineering project: build a 3D scanner with pan/tilt mechanism',
    image: ['/images/distanceplot.png'],
    tags: ['Arduino', 'Integration', 'Python','Software'],
    sections: [
      { type: 'image', src: '/images/3dscanner.png', caption: 'The 3D scanner' },
      { type: 'text', content: "This mini-project focused on designing and building a rudimentary 3D scanner using a pan/tilt mechanism driven by two hobby servo motors and an infrared distance sensor, all controlled by an Arduino. The scanner was tasked with capturing spatial data from an object of known geometry and reconstructing its 3D profile through software-based visualization. The system integrated mechanical design, electrical wiring, and sensor calibration and data was transmitted via serial communication and processed using Python and MATLAB to generate both 2D and 3D visualizations. This project helped reinforce key skills in working with sensors and actuators, and introduced the challenge of turning physical measurements into digital models." },
      { type: 'image', src: '/images/scancad.png', caption: 'The CAD model of the 3D scanner' },
      { type: 'text', content:"The objective of the design was to enable the infrared distance sensor to rotate only in the horizontal (pan) and vertical (tilt) directions, ensuring controlled scanning of the target geometry. Two Vigor VS-2 hobby servos were used to drive the motion. The base servo provides horizontal rotation, while the second servo, mounted orthogonally on an arm, controls vertical tilt. This compact configuration allowed the sensor to sweep across the target plane without introducing unnecessary complexity. All custom components were modeled in CAD and fabricated with a 3D printer."},
      { type: 'image', src: '/images/codethings.png', caption: 'Data processing platforms used' },
      {type: 'text', content: 'The software workflow involved three main components: Arduino control code, serial data transmission, and visualization scripts in Python and MATLAB. The Arduino collected analog distance readings and servo angles, then sent the data over serial to a Python script running on the laptop. Python handled data parsing and organization, storing each sweep as a nested list corresponding to servo positions and sensor values. These structured datasets were then imported into MATLAB, where we generated both top-down and 3D visualizations of the scanned object. This multi-platform approach allowed us to separate hardware control from data processing and visualization, making the system easier to debug and extend. Python handled data parsing and organization, storing each sweep as a nested list corresponding to servo positions and sensor values. The scanning pattern followed a zigzag trajectory: each horizontal sweep was performed at a fixed tilt angle, starting from left to right, then incrementing the tilt slightly and sweeping right to left, and so on. This alternating pattern preserved spatial continuity and simplified grid construction for later visualization. It also ensured faster scanning by eliminating the need to reset the pan servo to its starting position after each sweep, allowing continuous motion and reducing mechanical delay.'},
      { type: 'image', src: '/images/simglesweepplot.png', caption: 'Single sweep data' },
      {type: 'text', content: 'This 3D surface plot visualizes the calibrated distance data collected from a single horizontal sweep using one servo. Although the dataset consists of only one row, the surface plot helps illustrate how distance varies across the sweep. A sharp drop-off near the end of the sweep indicates a significant change in surface geometry, and the bottom two corners of the star-shaped object begin to emerge in the profile.'},
      { type: 'image', src: '/images/scaninwork.png', caption: '3D scanner in use' },
      {type: 'text', content: 'The scanning system used two servos—one for horizontal (pan) and one for vertical (tilt) motion—allowing the IR sensor to sweep across a full 2D grid. At each (pan, tilt) coordinate, the sensor recorded an analog voltage corresponding to distance. These readings were stored row-by-row in a 2D array, forming a complete spatial dataset.'},
      { type: 'image', src: '/images/distanceplot.png', caption: '3D scanner processed results' },
      {type: 'text', content: 'The data was calibrated and visualized using MATLAB to produce both 3D surface plots and top-down heatmaps. his 3D surface plot visualizes the calibrated distance data collected from the pan/tilt scanner. The peaks and valleys in the surface clearly reveal the contour of the scanned shape, allowing us to map its geometry in physical space. The color gradient enhances interpretability, with cooler tones representing closer surfaces and warmer tones indicating greater distances.'},
    ]
  },
  {
    id: 'project-4',
    title: 'IMD Latch',
    description: 'Designed PCB layout in KiCad of insulation monitoring device latch and populated board for Olin MKVII formula car',
    image: ['/images/formulacar.jpg'],
    tags: ['KiCad', 'Electronics'],
    sections: [
      { type: 'text', content: "As part of the Olin Electric Motorsport high voltage subteam, I designed the IMD latch to interface with the IMD to emergency shutdown the electric car. I performed electrical component analysis to minimize interference on the IMD latch PCB." },
      { type: 'image', src: '/images/imd_latch.png', caption: 'The KiCad model of the IMD latch' },
    ]
  },
  
  {
    id: 'project-5',
    title: 'Braille E-Reader',
    description: 'Olin Assistive Technology Lab: Braille E-Reader',
    image: ['/images/camdot.png'],
    tags: ['CAD', 'Integration'],
    sections: [
      { type: 'text', content: "As a member of the mechanical electrical actuation integration subteam on Olin Assistive Technology Lab, I utilized CAD to collaboratively design the magnetic mechanical actuation of braille e-reader cells. I analyzed mechanical actuation systems to identify the most electrically efficient and manufacturable design for large-scale production." },
      {type: 'image', src: '/images/braille_bits.jpg', caption: 'Resin Printed 2x scale prototypes (100 NTD for reference)' },
      { type: 'image', src: '/images/mechanism.png', caption: 'The CAD model of a single cell' },
      { type: 'text', content: 'I explored different mechanical actuation system, creating and testing a custom rotational actuation system inspired by a click pen but scaled down around 10mm in diameter. I created multiple prototypes to test the feasability of a scaled down version and compared it to other systems like a cams based system.  '},

    ]
  },
  {
    id: 'project-6',
    title: 'Gourd Facial Detection',
    description: 'Quantatative Engineering Analysis 1: Facial detection program to match faces with gourds',
    image: ['/images/gourd.png'],
    tags: ['MATLAB', 'Linear Algebra'],
    sections: [
      { type: 'image', src: '/images/gourd.png', caption: 'Gourd detection results' },
      {type: 'text', content: 'This project performs facial analysis by first converting 64x64 grayscale images into 4096-element vectors and normalizing them by subtracting the mean image. Principal Component Analysis is then applied to a training set of gourd images using Singular Value Decomposition, producing a set of principal components known as “eigengourds.” These components define a lower-dimensional space that captures the main variations in the gourd dataset. Face images are then projected into this eigengourd space, and their similarity to each gourd is measured by computing Euclidean distances between their projections. The system identifies the gourd that each face most closely resembles based on these distances.'}
    ]
  },
  {
    id: 'project-10',
    title: 'CNC Treasure Box',
    description: 'A CNC-machined coffin-shaped box for a Guatemalan worry doll, designed to explore design for manufacturing, machining tolerances, and interference-fit assembly.',
    image: ['/images/final_bottom_coffin.jpg'],
    tags: ['Design for Manufacturing', 'CAD', 'CAM', 'CNC Machining', 'Tolerancing'],
    sections: [
      {
        type: 'text',
        content: 'OBJECTIVE\nThis project explored the fundamentals of design for manufacturing: applying machining best practices, planning tolerances and fits, and iterating a CAD design into a CAM toolpath and a finished CNC-milled assembly. The result is a small coffin-shaped treasure box for a Guatemalan worry doll, so you can put your worries to rest.\n\nDESIGN REQUIREMENTS\n- Two parts machined from 3 x 3 x 1.25 in aluminum 6061 stock\n- Olin Standard tool library and 2.5-axis milling\n- One-sided machining on the Tormach; no part flipping\n- Maximum target machining time of 30 minutes per part\n- A clearance-fit pocket to hold the treasure\n- The two halves must be held together entirely by a force/interference fit, with no glue, hinge, or fasteners'
      },
      { type: 'image', src: '/images/full_cad.png', caption: 'CAD rendering of the coffin-shaped treasure box.' },
      {
        type: 'text',
        content: 'DESIGN CHALLENGES AND DFM DECISIONS\n\nTOLERANCING AND FIT\nThe top and bottom halves needed to align and fit reliably. We selected an RC6 running fit because it is more forgiving than a tighter fit. For the 0.2514 in target diameter, the closest available reamer was 0.2505 in. The hole diameter uses a unilateral tolerance so it cannot be smaller than the pin shaft.\n\nASSEMBLY\nThe halves join without glue or fasteners using one round dowel pin and one diamond locating pin. The round pin locates the parts, while the diamond pin helps prevent binding and over-constraint during assembly.\n\nGEOMETRY AND MATERIAL\nThe internal pocket had to fit the worry doll while preserving the coffin outline and limiting unnecessary material removal. The pocket is 1.8 in long, with a width ranging from 1.4 to 1.6 in. The parts were designed for the specified 6061 aluminum stock and one-sided CNC machining.'
      },
      { type: 'image', src: '/images/top_coffin_drawing.png', caption: 'Dimensioned part drawings showing the pocket and pin-fit details of top half.' },
      { type: 'image', src: '/images/bot_coffin_drawing.png', caption: 'Dimensioned part drawings showing the pocket and pin-fit details of bottom half.' },

      { type: 'image', src: '/images/coffin_cam.png', caption: 'CAM toolpaths generated from the CAD design.' },
      {
        type: 'text',
        content: 'MACHINING AND RESULTS\nThe design was manufactured as two one-sided, 2.5-axis milling operations on a Tormach using the Olin Standard tool library. The bottom part took approximately 39 minutes to machine, exceeding the 30-minute-per-part target. Our overall cycle-time estimate was about 40 minutes of milling, plus approximately 5 minutes for assembly.\n\nThe project met the core design objective of producing a two-part, pin-located treasure box, but the bottom-part machining time did not meet the time constraint. This result highlighted the tradeoff between the pocket geometry, machining strategy, and cycle-time target.'
      },
      { type: 'image', src: '/images/bottom_coffin_machining.jpg', caption: 'The CNC machining setup' },
      {
        type: 'text',
        content: 'ASSEMBLY\nThe round dowel pin and diamond locating pin bring the two machined halves together without adhesives or separate fasteners. The combination provides location while reducing the risk of binding that can come from over-constraining both locating features. However, while generating CAM toolpaths I mistakenly drilled a hole too large to secure the diamond pin to so we used two dowel pins instead.'
      },
      { type: 'image', src: '/images/exploded_coffin.png', caption: 'Exploded assembly drawing of the two halves and locating pins' },
      {
        type: 'text',
        content: 'SKILLS DEVELOPED\n- Generating CAM toolpaths from CAD\n- Operating a Tormach CNC mill\n- Designing parts for tolerance and fit\n\nCOST ESTIMATE\nThe aluminum material estimate was $30. At a machining rate of $60 per hour, 40 minutes of milling is approximately $40, for an estimated $70 in material and machining before other costs. Assembly is estimated at 5 minutes.\n\nFor comparison, the supplied 3DHub estimates were $15 in PLA and $55 in ABS; finish was not expected to change those estimates.'
      },
      { type: 'image', src: '/images/final_coffin.jpg', caption: 'Final CNC-machined treasure box' },
      { type: 'image', src: '/images/full_coffin.jpg', caption: 'Final CNC-machined treasure box assembled' },

    ]
  },
   {
    id: 'project-11',
    title: 'Small Batch Rollerblades',
    description: 'Design for Manufacturing: Urethane-Cast Wheels and Vacuum-Formed Rollerblades',
    image: ['/images/rollerblades_final.jpg'],
    tags: ['DFM', 'Urethane Casting', 'Vacuum Forming', 'CAD'],
    sections: [
      { type: 'text', content: "A pair of functional rollerblades designed for small batch manufacturing, combining vacuum-formed ankle supports with urethane-cast wheels made in silicone molds. Built to fit within the course requirements (under 10 parts, within a 10 x 10 x 10 in box), the project covers the full path from CAD to tooling to a skate-ready assembly, along with a cost and production analysis for a target of 5 pairs per day." },
      { type: 'image', src: '/images/rollerblades_final.jpg', caption: 'The finished rollerblades' },

      { type: 'text', content: "Objective: Design a product that uses a product platform of both cast parts and a vacuum-formed shell, while staying within strict process limits: vacuum-formed shells under 5 in tall, cast parts under 7 in³ with wall thickness between 0.1 and 0.5 in, draft angles on all molds, no 3D-printed parts in the final product, and original CAD only. Two full assemblies were required, one per teammate. Urethane casting bridges prototyping and production, with batches of 100 to 1000 per month achievable, so the design was developed with that scale in mind." },
      { type: 'image', src: '/images/rollerblades_render.png', caption: 'Rendering of the rollerblade design' },

      { type: 'text', content: "Process: I printed vacuum-form molds in ABS/ASA on the Stratasys, then formed the ankle supports and secured them to a wooden base. For the wheels, I printed the wheel mold and inner wheel pieces, vapor smoothed the mold print for a better surface finish, and poured a silicone mold using Mold Star 16 Fast. I then cast TASK 16 urethane over the inner wheel pieces. Finally, I assembled the straps, wheel frame, and padding." },
      { type: 'image', src: '/images/rb_parts.png', caption: 'Vaccum form mold and wheel molds' },
      { type: 'image', src: '/images/wheel_smooth.png', caption: 'Vapor smoothed wheel mold positive' },
      { type: 'image', src: '/images/wheel_molds.png', caption: 'Silicone mold' },
      { type: 'image', src: '/images/process.png', caption: 'Casting TASK 16 urethane over the inner wheel pieces' },
      { type: 'image', src: '/images/half_cast.png', caption: 'Half-cast wheel' },
      { type: 'image', src: '/images/single_wheel.png', caption: 'Single wheel' },


      { type: 'text', content: "Challenge 1: Material selection and cure time. The wheels needed to be 90A hardness, and I originally planned to use Reynolds AM PMC-790. It takes 2 days to fully cure, which did not fit our timeline with multiple wheels to make. I switched to TASK 16, which is softer than the target hardness but still worked well. It can be demolded in about 1.5 hours and fully cures in a day, so we could cast and iterate in a realistic production cycle." },

      { type: 'text', content: "Challenge 2: Assembly with sourced parts. Some components were not manufactured by us, so the assembly required a lot of improvisation. I sourced ratchet straps, velcro straps, and the wheel frame from scrapped rollerblades, built the base out of wood, and machined aluminum brackets to secure the ratchets." },
      { type: 'image', src: '/images/assembly_rb.png', caption: 'Assembly with salvaged straps and frame, wooden base, and machined aluminum brackets' },

      { type: 'text', content: "Challenge 3: Rigidity of the vacuum-formed plastic. Experimental testing showed that the HIPS plastic was not strong enough to withstand the forces of skating, and the supports broke. If I did this again, I would injection mold the part instead, which would let me vary wall thickness and reinforce the areas that see the most stress." },
      { type: 'text', content: "Results. We built a pair of rollerblades that met the design requirements. The two main tradeoffs were softer wheels than the 90A target, chosen to hit our timeline, and vacuum-formed supports that were too weak for real skating loads." },

      { type: 'text', content: "Cost analysis (target: 5 pairs per day). Recurring costs come to about $241.05 per day: HIPS plastic (10 sheets) at $150, TASK 16 urethane (1200 g) at $39.40, and solid ASA plastic (210 g) at $51.65. One-time tooling costs total $24.45: Mold Star (382 g) at $16, ASA at ~18% infill (25 g) at $6.15, and acetone (~50 ml) at $2.30. [TODO: add the 3DHub quote comparison and cycle time estimates per operation]" },
      { type: 'image', src: '/images/BOM_rb.png', caption: 'Bill of materials and cost analysis' },

      { type: 'text', content: "Skills developed. Vacuum forming, silicone mold making, urethane casting, designing for draft and moldability, surface modeling in CAD, material selection under schedule constraints, assembly with sourced components, and cost and production-rate analysis. [TODO: edit to match your own list]" },
    ]
  },
  {
    id: 'project-12',
    title: 'Injection Molded Tech Deck',
    description: 'Design for Manufacturing: Designing for large batch production with injection molding',
    image: ['/images/techdeck_final.jpg'],
    tags: ['DFM', 'Injection Molding', 'CNC Machining', 'CAD'],
    sections: [
      { type: 'text', content: "A tech deck designed for high-volume injection molding, with a molded board and press-fit trucks that pop into holes in the deck with no fasteners. This project covers the full path from DFM-driven CAD to CNC-machined aluminum tooling to a molded batch of at least 5 assemblies, sized for a customer target of 1,000 to 10,000 units per month." },
      { type: 'image', src: '/images/techdeck_final.jpg', caption: 'The finished tech deck' },

      { type: 'text', content: "Objective: Design and manufacture a plastic product with at least 2 parts (1 injection molded) joined by an appropriate plastic joining method, using a 2-sided aluminum mold under a 2 oz shot size, 5° of draft. My partner and I each took one half of the mold: I designed the trucks and milled the bottom half of the mold, and my partner milled the top half and designed the skateboard." },
      { type: 'image', src: '/images/skate_cad.png', caption: 'CAD rendering of the tech deck' },
      { type: 'text', content: "Design iterations: We went through three iterations, mostly on the trucks, working out how they attach to the board. We wanted a press fit so you could pop them into the holes in the skateboard, so I tried different geometries that hold firmly without falling out. I originally wanted rolling wheels, but at this scale the geometry for a separate resin-printed wheel that pops onto the truck axle would be very hard to make well. I decided to mold the wheels in as solid plastic instead, which also removed an assembly step." },

      { type: 'image', src: '/images/mold_cad.png', caption: 'CAD rendering of the tech deck' },
      { type: 'image', src: '/images/milling_path.png', caption: 'CAM toolpaths for the bottom mold half' },
      { type: 'image', src: '/images/milling_p2.png', caption: 'Machining aluminum mold half process' },
      { type: 'image', src: '/images/milling_p1.png', caption: 'Machining aluminum mold half ' },
      { type: 'image', src: '/images/truck_flow.png', caption: 'Mold flow analysis' },
      { type: 'image', src: '/images/injecting.jpg', caption: 'Molding the parts' },
      { type: 'image', src: '/images/skate_shoot.jpg', caption: 'Molding the parts' },

      { type: 'text', content: "Process: I machined the bottom half of the mold from an aluminum block on the Tormach, using a 1/4 in end mill and a 5° draft tool. The cut took about 3 hours because we wanted a very smooth finish. We molded in ABS with a mold temperature of 180°F, a nozzle at 500°F, and a barrel at 475°F (we kept it a little lower, around 470°F, because the ABS burned at higher settings). Final settings were 10 tons of clamp pressure and a 4 second injection time." },

      { type: 'text', content: "Challenge 1: Tolerancing and fit. The first parts did not fit together well. I ran another finishing pass on the pierce side with a fine tip and small stepovers, which gave a very smooth surface and let the two pieces fit together better. We also measured shrinkage and as-molded dimensions against CAD: board length was 3.83 in vs 3.84 in in CAD, board width was 1.32 in vs 1.32 in, axle diameter was 0.17 in vs 0.15 in, and wheel diameter was 0.35 in vs 0.32 in. The board dimensions held within about 0.01 in, while the small features (axle and wheel) came out larger than designed, so for production I would adjust those features in the mold." },
      { type: 'image', src: '/images/skate_part.png', caption: 'Trucks next to the board' },

      { type: 'text', content: "Challenge 2: Getting good shots. Our first shots were too short because the mold stack was not exactly 4 in, which the injection molder requires. We also centered the halves using only the curvature of the parting line, so the mold was constrained on one axis and we had to eyeball the alignment. Shot quality was hard to dial in, with many undershots and overshots. We should have used our flow analysis to find the ideal shot time earlier. Fixes: bringing the stack height to exactly 4 in, settling on a 4 second injection time, raising clamp pressure to 10 tons, and purging old material out of the press." },
      { type: 'image', src: '/images/skate_parts.png', caption: 'Molding the parts' },

      { type: 'text', content: "Challenge 3: Part geometry and ejection. A long flat part is hard to eject and prone to warping, especially when removed from the mold too early, and the ABS overheated and burned at the higher barrel setting. We let each part cool for around 3 minutes and spent about a minute ejecting, which kept the cycle under 5 minutes." },
      { type: 'image', src: '/images/work_in_progess.png', caption: 'Ejecting the parts' },

      { type: 'text', content: "Results and design for production. The molded board and trucks fit together as designed, and we produced the required batch of assemblies. If this went to bulk production, I would: (1) add a more aggressive draft angle on the skateboard, since it was difficult to eject, (2) adjust the truck dimensions so they slot into the board more easily, (3) add centering points of contact on the parting face so the halves self-align, and (4) use a smoother curve instead of the harsh slope between the skateboard and the trucks." },

      { type: 'text', content: "Cycle time. Injection took 4 seconds, cooling around 3 minutes, and ejection about a minute, for under 5 minutes per shot. Assembly takes just a few seconds, and would be faster with improved part geometry and shrinkage tolerances. The gates could the thinner to make them easier to snap off and the draft should be more agressive to make ejection faster. " },

      { type: 'text', content: "Skills developed. Design for injection molding (draft, parting line, shrinkage), CAD for press-fit geometry, CNC machining and CAM for aluminum tooling, mold flow analysis, injection molding process tuning (temperature, pressure, shot time), and cycle time and cost analysis." },
    ]
  },


]

