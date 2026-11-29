"""Sorting Claw: every dimension the CAD uses, with where it came from.
basis: ds = maker datasheet or drawing, est = estimate from photos (measure on arrival), pick = our design choice.
Units mm, grams, kg*cm."""

D = {
    # items to sort
    'can_d':        (66.0, 'ds', '12 oz soda can body (Crown 211, 66 mm)'),
    'can_h':        (122.2, 'ds', '12 oz can height (Crown, 122.22 mm)'),
    'can_g':        (14.9, 'ds', 'empty 12 oz can, about 14.9 g'),
    'napkin_d':     (60.0, 'pick', 'used napkin crumpled to a ball about can-width'),
    'grip_from_bottom': (50.0, 'pick', 'A: side claw grabs the can 50 mm up from its bottom'),
    'grip_top':     (95.0, 'pick', 'B and C: top-down claw grabs the can 95 mm up, near the top, like an arcade claw'),

    # table and board
    'table_w':      (914.4, 'ds', '3 ft fair table'),
    'table_d':      (762.0, 'est', '30 in deep table (check at the Parish Hall)'),
    'board_w':      (609.6, 'pick', '24 in base board'),
    'board_d':      (457.2, 'pick', '18 in base board'),
    'board_t':      (12.0, 'pick', '1/2 in plywood'),
    'pick_r':       (150.0, 'pick', 'pickup X is 150 mm in front of the robot center'),
    'bin_r':        (150.0, 'pick', 'funnels 150 mm left and right of the robot center'),

    # HuskyLens (from the MS-2000 STEP file and DFRobot layout drawing)
    'husky_w':      (52.0, 'ds', 'SEN0305 board'),
    'husky_h':      (44.5, 'ds', 'SEN0305 with mounting tab'),
    'husky_t':      (12.3, 'ds', 'board plus lens side plus screen side'),
    'husky_hfov':   (60.0, 'est', 'OV2640 stock lens, horizontal (not published for v1)'),
    'husky_vfov':   (45.0, 'est', 'vertical'),

    # boards
    'bit_w': (52.0, 'ds', 'micro:bit'), 'bit_h': (42.0, 'ds', 'micro:bit'),
    'drv_w': (65.0, 'ds', 'Waveshare Servo Driver for micro:bit 65 x 36'), 'drv_h': (36.0, 'ds', ''),

    # servos
    'mg996_l': (40.7, 'ds', 'MG996R'), 'mg996_w': (19.7, 'ds', ''), 'mg996_h': (42.9, 'ds', ''),
    'mg996_kgcm': (9.0, 'ds', 'MG996R at 4.8 V'),
    'mg90_l': (22.8, 'ds', 'MG90S'), 'mg90_w': (12.2, 'ds', ''), 'mg90_h': (28.5, 'ds', ''),
    'mg90_kgcm': (1.8, 'ds', 'MG90S at 4.8 V'), 'mg90_g': (13.4, 'ds', ''),
    'fs90r_l': (23.2, 'ds', 'FS90R continuous'), 'fs90r_w': (12.5, 'ds', ''), 'fs90r_h': (22.0, 'ds', ''),
    'fs90r_kgcm': (1.3, 'ds', 'FS90R at 4.8 V'),

    # Waveshare 4-DOF metal arm (Waveshare dimension drawing; link lengths estimated from it)
    'wa_plate_l':   (149.6, 'ds', 'base plate'), 'wa_plate_w': (80.0, 'ds', ''),
    'wa_feet':      (9.37, 'ds', 'standoff feet'),
    'wa_deck_z':    (36.2, 'ds', 'turntable deck top above the table'),
    'wa_deck':      (60.0, 'ds', '60 x 60 deck'),
    'wa_box_w':     (59.8, 'ds', 'shoulder bracket'), 'wa_box_d': (42.7, 'ds', ''),
    'wa_shoulder_z': (49.84, 'ds', 'shoulder pivot above the deck'),
    'wa_reach':     (167.0, 'ds', 'shoulder to gripper tip, arm level'),
    'wa_L1':        (90.0, 'est', 'upper arm pivot to pivot'),
    'wa_L2':        (120.0, 'est', 'forearm elbow to wrist'),
    'wa_shoulder_fwd': (10.0, 'est', 'shoulder pivot ahead of the turn axis'),
    'wa_stock_open': (45.0, 'est', 'stock flat fingers, tip gap fully open (photos)'),
    'wa_link_g':    (25.0, 'est', 'each aluminum link'),
    'wa_a1':        ((35.0, 135.0), 'est', 'upper arm angle range from level'),
    'wa_a2':        ((-55.0, 35.0), 'est', 'forearm angle range from level'),
    'wa_rel':       ((25.0, 165.0), 'est', 'upper arm minus forearm angle (linkage limit)'),

    # printed wide fingers (designs A and C)
    'fing_pivot_gap': (30.0, 'est', 'gear pivot spacing (stock gears kept)'),
    'fing_len':     (75.0, 'pick', 'printed finger length'),
    'fing_grip_at': (50.0, 'pick', 'grip pads 50 mm out from the pivots'),
    'fing_open_deg': (55.0, 'pick', 'each finger swings 55 deg open'),
    'fing_g':       (18.0, 'est', 'pair of PLA fingers'),

    # crane / tower choices
    'tower_top':    (460.0, 'pick', 'crane tower top above the table (raised so the can clears the tummy boxes)'),
    'riser_a':      (30.0, 'pick', 'design A: pickup pad 30 mm tall so the arm can reach down to it'),
    'claw3_open':   (110.0, 'pick', '3-finger claw open circle'),
    'claw3_h':      (45.0, 'pick', 'claw hub height'),
    'claw3_fing':   (60.0, 'pick', 'claw finger length'),
    'spool_r':      (10.0, 'pick', 'winch / pinion radius'),
    'col_top':      (450.0, 'pick', 'lift column top'),
    'body_h_tall':  (200.0, 'pick', 'tummy bin box height for C'),
    'body_h_b':     (190.0, 'pick', 'tummy bin box height for B'),
}

def v(k):
    return D[k][0]
