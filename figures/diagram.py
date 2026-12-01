from math import cos, sin, pi
from itertools import product
title='A core and an unmatched vertex'
subtitle='Q4002'
formula='An alternating reachability example'
alt='The left vertices are cover roles. Matched right vertices sit in the middle. The far-right unmatched vertex reaches its matched neighbors along alternating edges. Any minimum cover excludes the unmatched vertex and uses only core roles.'
notes=['The left vertices are cover roles. Matched', 'right vertices sit in the middle. The far-', 'right unmatched vertex reaches its matched', 'neighbors along alternating edges. Any minimum', 'cover excludes the unmatched vertex and uses', 'only core roles.']
lines=[]
dots=[]
labels=[]
cover = [(-1.05, 0, .6), (-1.05, 0, -.6)]
matched = [(0, 0, .6), (0, 0, -.6)]
unmatched = (1, .24, 0)
for i, (u, v) in enumerate(zip(cover, matched), 1):
    lines.extend([("curve", [u, v]), ("tangent", [u, unmatched])])
    dots.extend([("open", u), ("open", v)])
    labels.extend([(f"s{i}", u, -17, -15), (f"m{i}", v, 6, -15)])
dots.append(("focus", unmatched))
labels.append(("b", unmatched, 8, -13))
