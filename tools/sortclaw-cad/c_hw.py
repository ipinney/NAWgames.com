"""Design C (Lift Tower): every bought part, its sizes, and where each number came from.
basis: ds = maker datasheet or drawing, std = standard size (ISO/ANSI), est = from photos or typical values (measure on arrival),
pick = our choice. Units mm, g."""

HW = {
    # structure
    'tube':      dict(name='1 in square aluminum tube, 4 ft', src='Home Depot, Everbilt 6616', w=25.4, wall=1.27, g_per_mm=0.33, basis='ds',
                      note='1 in square, 1/20 in wall (Everbilt 802537 spec)'),
    'susan':     dict(name='4 in square lazy susan bearing', src='Triangle 4 in, Amazon B009NY8ZGK', w=101.6, t=7.94, hole_pitch=80.8,
                      center=54.9, screw='#6 (use M3)', basis='ds', note='5/16 in thick, holes 3.18 in on center, 2.16 in center hole'),
    'b608':      dict(name='608 skateboard bearing', src='Amazon B09PKD8QZZ', d=22.0, bore=8.0, t=7.0, g=12.0, basis='std'),
    'board':     dict(name='Plywood 24 x 18 x 1/2 in', w=609.6, d=457.2, t=12.0, basis='std'),

    # motors
    'mg996':     dict(name='MG996R servo', src='Amazon B09JWK494C (Deegoo)', l=40.7, w=19.7, h_case=38.9, spline_h=4.0, tab_l=54.0, tab_t=2.5,
                      tab_under=26.0, shaft_off=10.0, spline='25T', kgcm=9.4, g=55.0, basis='ds/est',
                      note='40.7 x 19.7 x 42.9 total; tabs 54 long with underside 26 up; shaft about 10 mm off center (est); comes with circle horn, grommets, 4 screws'),
    'horn996':   dict(name='MG996R circle horn (in the box)', d=25.0, t=2.5, basis='est'),
    'mg90':      dict(name='MG90S servo', src='Amazon B0CNL755KP (Deegoo)', l=22.8, w=12.2, h=28.5, tab_l=32.5, tab_under=18.5, shaft_off=6.0,
                      kgcm=1.8, g=13.4, basis='ds/est', note='22.8 x 12.2 x 28.5; tabs 32.5 long; comes with horns and screws'),
    'stepper':   dict(name='28BYJ-48 stepper, 5 V, with ULN2003 board', src='Amazon B01CP18J4A (ELEGOO)', d=28.0, t=19.0, ear_pitch=35.0, ear_hole=3.5,
                      ear_w=42.0, shaft_d=5.0, shaft_flats=3.0, shaft_len=9.0, boss_d=9.0, boss_h=1.5, shaft_off=8.0, kgcm=0.30, g=37.0,
                      basis='ds', note='28 x 19 body, ears 35 mm apart, 5 mm double-D shaft 9 mm long, shaft 8 mm off center, 300 gf-cm pull-in'),

    # electronics
    'switch':    dict(name='Omron D2F-L lever micro switch', src='Amazon B0DBV8XGG4, or DigiKey Omron D2F-L', l=12.8, w=5.8, h=6.5, hole_d=2.0, hole_pitch=6.5,
                      lever_l=12.7, op_h=6.8, basis='ds', note='12.8 x 5.8 x 6.5, two 2 mm holes 6.5 apart, M2 screws'),
    'husky':     dict(name='HuskyLens AI camera', src='Amazon B085NL4XCB (DFRobot SEN0305)', w=52.0, h=44.5, ma_5v=230, basis='ds',
                      note='3.3-5 V; DFRobot says it needs 5 V I2C, so it goes through a level shifter'),
    'shifter':   dict(name='SparkFun bi-directional logic level converter', src='Amazon B088FYQJYZ (SparkFun BOB-12009)', basis='ds',
                      note='3.3 V micro:bit I2C <-> 5 V HuskyLens I2C'),
    'driver':    dict(name='Waveshare Servo Driver for micro:bit', src='Amazon B07H19K9S2 (Waveshare 15072)', w=65.0, h=36.0, basis='ds',
                      note='PCA9685; POWER micro USB 5 V or VIN 6-12 V; header with P0 P1 P2 P8 P12-P16, SCL, SDA, GND, 3V3, 5V'),
}

# fasteners: (key, what, qty, where)
FASTENERS = [
    ('m8x30', 'M8 x 30 bolt', 4, 'bearing axles through the sleeve forks'),
    ('m8nut', 'M8 nylon lock nut', 4, 'bearing axles'),
    ('m8w', 'M8 washer', 4, 'under each nut'),
    ('m4x45', 'M4 x 45 bolt', 2, 'through the socket and the tube, and through the top cap and the tube'),
    ('m4nut', 'M4 nylon lock nut', 2, 'tube bolts'),
    ('m3x10', 'M3 x 10 bolt', 14, 'lazy susan to base (4) and to turret plate (4), boom to sleeve (4), stepper to bracket (2)'),
    ('m3x20', 'M3 x 20 bolt', 1, 'claw finger B pivot'),
    ('m3nut', 'M3 nut', 14, 'captured in printed hex pockets'),
    ('m3nyloc', 'M3 nylon lock nut', 1, 'finger B pivot'),
    ('m3w', 'M3 washer', 3, 'stepper ears (2), finger pivot (1)'),
    ('m2x10', 'M2 x 10 bolt with nut', 4, 'the two limit switches'),
    ('wood8', '#8 x 3/4 in wood screw', 8, 'tower base (4) and camera foot (4) to the board'),
    ('servoscr', 'Screws in the servo boxes', 0, 'MG996R into the base, MG90S onto the claw plate, horns onto the gear and turret plate'),
]

# extra small parts added in the deep dive
EXTRA = [
    ('BOB-12009 logic level converter', 'Amazon (SparkFun)', 4.99, 'https://www.amazon.com/dp/B088FYQJYZ', 'keeps the micro:bit safe from the camera\'s 5 V I2C'),
    ('D2F-L lever micro switch, 4-pack', 'Amazon', 8.99, 'https://www.amazon.com/dp/B0DBV8XGG4', 'top and bottom limit switches, documented size'),
    ('Servo extension cable 50 cm, 10-pack', 'Amazon', 9.99, 'https://www.amazon.com/dp/B07PP732XF', 'MG90S lead from the claw down the tower; MG996R lead to the back panel'),
    ('Jumper wires 50 cm, 120 pack', 'Amazon', 13.99, 'https://www.amazon.com/dp/B07GD3KDG9', 'stepper board, switches, camera, level shifter'),
    ('M3 and M2 bolt kits, M4 x 45, lock nuts', 'Amazon', 35.56, 'https://www.amazon.com/dp/B0FGV5FCBN', 'covers every small bolt in the list'),
]
