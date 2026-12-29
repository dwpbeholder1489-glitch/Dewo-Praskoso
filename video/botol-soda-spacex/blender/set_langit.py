"""Di antara awan: tabung menanjak, bocor dan terbakar."""
MIST, EKS = (30, 300, .16, (.6, .78, .95)), .05
langit("#CFE8FA", "#1C5FC4", .9, 0, "#7DBDF2"); random.seed(6); aw = licin("awan", "#FFFFFF", .95, .4)
for i in range(46):
    y = random.uniform(8, 90); kepul(random.uniform(-1, 1) * (8 + y * .7), y, -9 + random.uniform(-2.5, 1.5) + y * .02, random.uniform(2.6, 5.5), aw, i, .55, 4)
for x, y, z, r in ((-5.4, 12, 3, 1.6), (6.4, 16, 7.5, 2.1), (-9, 26, 13, 3), (8, 9, -2.5, 1.7)): kepul(x, y, z, r, aw, x, .5)
lampu("SUN", 0, 0, 10, 4., "#FFF0D0", .02, (.8, .2, .7)); lampu("AREA", -5, -8, 2, 420, "#DCEBFF", 5, (1.3, 0, -.5))
