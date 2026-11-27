"""
Gera os bonecos do BioSense no Blender (menino e menina) e exporta em glTF binário.

Uso (com o Blender instalado como programa):
    blender -b -P tools/blender/modelar_bonecos.py
ou (com o módulo Python bpy):
    python tools/blender/modelar_bonecos.py

Saída: public/modelos/boneco-menino.glb, boneco-menina.glb e os .blend editáveis em tools/blender/.
Regras seguidas (docs/modelo-blender.md):
- 8 objetos de região com nomes exatos (regiao_*); detalhes que não mudam de cor com nome fixo_*
- material da pele chamado "pele" (o app troca o tom); cores lisas, roughness ~0.7, sem metal
- de frente para -Y (vista frontal do Blender), pés em Z = 0; exportado sem Draco
"""
import math, os, sys
import bpy, bmesh
from mathutils import Vector, Matrix

RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
SAIDA = os.path.join(RAIZ, 'public', 'modelos')

# ---------------------------------------------------------------- cores
def srgb(h):
    h = h.lstrip('#'); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    lin = lambda v: v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4
    return (*[lin(v) for v in c], 1.0)

PALETA = {
    'pele': '#E2AE85', 'olho': '#1F2A44', 'brilho': '#FFFFFF',
    'boca': '#B4534A', 'bochecha': '#EFA39A', 'tenis': '#3A4256', 'sola': '#EDE8DF',
    'meia': '#F4F1EA',
}
ESTILOS = {
    'menino': {'camiseta': '#8FB3E3', 'gola': '#7FA6DC', 'baixo': '#3D5A99', 'cabelo': '#4A3428'},
    'menina': {'camiseta': '#F3CADB', 'gola': '#EBB5CB', 'baixo': '#3D5A99', 'cabelo': '#5A3626', 'laco': '#E68FB3'},
}

MATS = {}
def mat(nome, cor, rough=0.72):
    if nome in MATS: return MATS[nome]
    m = bpy.data.materials.new(nome)
    m.use_nodes = True
    b = m.node_tree.nodes.get('Principled BSDF')
    b.inputs['Base Color'].default_value = srgb(cor)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = 0.0
    m.diffuse_color = srgb(cor)
    MATS[nome] = m
    return m

# ---------------------------------------------------------------- geometria
def lathe(perfil, seg=32, fechar=(True, True)):
    """perfil: lista de (z, rx, ry[, dx, dy]) de baixo para cima. Retorna bmesh."""
    bm = bmesh.new(); aneis = []
    for p in perfil:
        z, rx, ry = p[:3]; dx = p[3] if len(p) > 3 else 0; dy = p[4] if len(p) > 4 else 0
        anel = [bm.verts.new((dx + rx * math.cos(2 * math.pi * i / seg), dy + ry * math.sin(2 * math.pi * i / seg), z)) for i in range(seg)]
        aneis.append(anel)
    for a, b in zip(aneis, aneis[1:]):
        for i in range(seg):
            j = (i + 1) % seg
            bm.faces.new((a[i], a[j], b[j], b[i]))
    for k, (anel, f) in enumerate(zip((aneis[0], aneis[-1]), fechar)):
        if not f: continue
        z = perfil[0 if k == 0 else -1][0]
        dx = perfil[0 if k == 0 else -1][3] if len(perfil[0 if k == 0 else -1]) > 3 else 0
        dy = perfil[0 if k == 0 else -1][4] if len(perfil[0 if k == 0 else -1]) > 4 else 0
        c = bm.verts.new((dx, dy, z))
        for i in range(seg):
            j = (i + 1) % seg
            bm.faces.new((anel[j], anel[i], c) if k == 0 else (anel[i], anel[j], c))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return bm

def esfera(r=1.0, seg=24, aneis=14, *_):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=aneis, radius=r)
    return bm

def objeto(nome, bm, material, pai=None, loc=(0, 0, 0), rot=(0, 0, 0), esc=(1, 1, 1), subsurf=1, suave=True):
    me = bpy.data.meshes.new(nome)
    bm.to_mesh(me); bm.free()
    for p in me.polygons: p.use_smooth = suave
    ob = bpy.data.objects.new(nome, me)
    bpy.context.collection.objects.link(ob)
    ob.data.materials.append(material)
    ob.location = loc; ob.rotation_euler = rot; ob.scale = esc
    if subsurf:
        m = ob.modifiers.new('Subdivision', 'SUBSURF'); m.levels = subsurf; m.render_levels = subsurf
    if pai: ob.parent = pai
    return ob

def regiao(nome):
    """Vazio que agrupa as peças de uma região (vira um nó com filhos no glTF)."""
    e = bpy.data.objects.new(nome, None)
    bpy.context.collection.objects.link(e)
    return e

def apontar(ob, inicio, fim):
    """Coloca um objeto feito ao longo de +Z para ir de 'inicio' a 'fim'."""
    d = (Vector(fim) - Vector(inicio))
    ob.location = inicio
    ob.rotation_mode = 'QUATERNION'
    ob.rotation_quaternion = Vector((0, 0, 1)).rotation_difference(d.normalized())

# ---------------------------------------------------------------- boneco
def construir(tipo):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    MATS.clear()
    est = ESTILOS[tipo]; menina = tipo == 'menina'
    M = {k: mat(k, v, 0.68 if k == 'pele' else (0.3 if k == 'olho' else 0.72)) for k, v in PALETA.items()}
    M['cabelo'] = mat('cabelo', est['cabelo'], 0.85)
    M['camiseta'] = mat('camiseta', est['camiseta'])
    M['gola'] = mat('gola', est['gola'])
    M['baixo'] = mat('saia' if menina else 'bermuda', est['baixo'])
    if menina: M['laco'] = mat('laco', est['laco'], 0.6)

    raiz = bpy.data.objects.new(f'boneco_{tipo}', None)
    bpy.context.collection.objects.link(raiz)
    R = {n: regiao(n) for n in ['regiao_cabeca', 'regiao_garganta', 'regiao_peito', 'regiao_barriga',
                                'regiao_bracos', 'regiao_maos', 'regiao_pernas', 'regiao_pes']}
    for e in R.values(): e.parent = raiz

    # ---------- cabeça (centro em z=2.72, frente = -Y)
    CZ, RC = 2.72, 0.43
    cab = objeto('cabeca', esfera(RC, 24, 14), M['pele'], R['regiao_cabeca'], loc=(0, 0, CZ), esc=(1.0, 0.96, 1.02))
    # bochechas de bebê / maxilar mais cheio
    objeto('cabeca_maxilar', esfera(0.31, 16, 10), M['pele'], R['regiao_cabeca'], loc=(0, -0.06, CZ - 0.16), esc=(1.05, 0.95, 0.72))
    objeto('nariz', esfera(0.045, 12, 8), M['pele'], R['regiao_cabeca'], loc=(0, -RC * 0.97, CZ - 0.04), esc=(1, 0.8, 0.9), subsurf=1)
    if not menina:
        for s in (-1, 1):
            objeto(f'orelha_{"dir" if s > 0 else "esq"}', esfera(0.085, 14, 10), M['pele'], R['regiao_cabeca'],
                   loc=(s * RC * 0.98, 0.02, CZ - 0.03), esc=(0.45, 0.8, 1.0))

    def na_cabeca(x, z, dentro=0.0):
        """Ponto na superfície frontal da cabeça (x, z relativos ao centro)."""
        y = -math.sqrt(max(0, (RC * 0.96) ** 2 - x * x - z * z)) + dentro
        return (x, y, CZ + z)

    # olhos, brilho, sobrancelhas, bochechas (fixos)
    for s in (-1, 1):
        lado = 'dir' if s > 0 else 'esq'
        ox, oz = s * 0.15, 0.04
        p = na_cabeca(ox, oz, 0.02)
        objeto(f'fixo_olho_{lado}', esfera(0.062, 18, 12), M['olho'], R['regiao_cabeca'], loc=p, esc=(0.85, 0.55, 1.15), subsurf=0)
        q = na_cabeca(ox + 0.02, oz + 0.03, -0.012)
        objeto(f'fixo_brilho_{lado}', esfera(0.018, 10, 8), M['brilho'], R['regiao_cabeca'], loc=q, subsurf=0)
        # sobrancelha: arco fino
        bm = bmesh.new()
        bmesh.ops.create_cone(bm, cap_ends=True, segments=8, radius1=0.011, radius2=0.011, depth=0.08)
        sb = objeto(f'fixo_sobrancelha_{lado}', bm, M['cabelo'], R['regiao_cabeca'], loc=na_cabeca(ox, 0.16, 0.012),
                    rot=(0, math.pi / 2 - s * 0.18, 0), subsurf=0)
        bx, bz = s * 0.25, -0.09
        objeto(f'fixo_bochecha_{lado}', esfera(0.06, 14, 10), M['bochecha'], R['regiao_cabeca'],
               loc=na_cabeca(bx, bz, 0.035), esc=(1.0, 0.35, 0.72), subsurf=0)
    # sorriso: arco de toro
    bm = bmesh.new()
    pts = []
    for i in range(13):
        a = math.pi * (0.15 + 0.7 * i / 12)
        pts.append((0.1 * math.cos(a), -0.06 * math.sin(a)))
    seg = 8; anel_ant = None
    for (x, z) in pts:
        c = Vector(na_cabeca(x, z - 0.1, 0.008))
        anel = [bm.verts.new(c + Vector((0, 0.016 * math.cos(2 * math.pi * k / seg), 0.016 * math.sin(2 * math.pi * k / seg)))) for k in range(seg)]
        if anel_ant:
            for k in range(seg):
                bm.faces.new((anel_ant[k], anel_ant[(k + 1) % seg], anel[(k + 1) % seg], anel[k]))
        anel_ant = anel
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    objeto('fixo_boca', bm, M['boca'], R['regiao_cabeca'], subsurf=1)

    # cabelo (fixo): calota cobrindo topo e trás
    bm = esfera(RC + 0.035, 24, 16)
    corte = [v for v in bm.verts if v.co.z < (0.04 if not menina else -0.04) + 0.5 * (-v.co.y)]  # testa na frente, nuca atrás
    bmesh.ops.delete(bm, geom=corte, context='VERTS')
    bmesh.ops.solidify(bm, geom=bm.faces[:], thickness=0.03)
    objeto('fixo_cabelo', bm, M['cabelo'], R['regiao_cabeca'], loc=(0, 0.01, CZ + 0.02), esc=(1.03, 1.0, 1.0))
    if not menina:
        # franja com mechas
        for x, rz in ((-0.2, 0.5), (-0.07, 0.2), (0.07, -0.15), (0.19, -0.45)):
            objeto('fixo_mecha', esfera(0.085, 14, 10, ), M['cabelo'], R['regiao_cabeca'],
                   loc=na_cabeca(x, 0.3, 0.03), rot=(0.5, rz, 0), esc=(0.9, 0.55, 0.65), subsurf=0)
    else:
        # cabelo comprido atrás até os ombros, sem cobrir o pescoço na frente
        objeto('fixo_cabelo_costas', lathe([(CZ - 0.62, 0.30, 0.16, 0, 0.18), (CZ - 0.4, 0.42, 0.24, 0, 0.16), (CZ - 0.1, 0.47, 0.3, 0, 0.12),
                                            (CZ + 0.15, 0.46, 0.33, 0, 0.08)], 20), M['cabelo'], R['regiao_cabeca'])
        for s in (-1, 1):
            objeto('fixo_cabelo_lado', lathe([(CZ - 0.5, 0.07, 0.07, s * 0.40, 0.02), (CZ - 0.2, 0.09, 0.09, s * 0.44, -0.02),
                                              (CZ + 0.1, 0.08, 0.1, s * 0.42, -0.04)], 16), M['cabelo'], R['regiao_cabeca'])
        for x, rz in ((-0.22, 0.9), (-0.08, 1.1), (0.08, 1.25), (0.22, 1.35)):
            objeto('fixo_franja', esfera(0.09, 14, 10), M['cabelo'], R['regiao_cabeca'],
                   loc=na_cabeca(x, 0.27, 0.035), rot=(0.4, 0, rz), esc=(1.1, 0.55, 0.6), subsurf=0)
        # laço
        lp = Vector((0.27, 0.05, CZ + 0.36))
        for s in (-1, 1):
            objeto('fixo_laco', esfera(0.075, 18, 12), M['laco'], R['regiao_cabeca'], loc=lp + Vector((s * 0.075, 0, s * 0.02)),
                   rot=(0, s * 0.3, 0), esc=(1.0, 0.45, 0.7), subsurf=0)
        objeto('fixo_laco_no', esfera(0.035, 10, 8), M['laco'], R['regiao_cabeca'], loc=lp)

    # ---------- garganta / pescoço
    objeto('pescoco', lathe([(2.12, 0.115, 0.105), (2.22, 0.108, 0.1), (2.36, 0.11, 0.1)], 16), M['pele'], R['regiao_garganta'])

    # ---------- tronco (camiseta): peito em cima, barriga embaixo; costura em z=1.70
    Y = 0.74  # achatamento frente-trás
    objeto('peito', lathe([(1.68, 0.335, 0.335 * Y), (1.80, 0.345, 0.345 * Y), (1.92, 0.36, 0.36 * Y), (2.02, 0.35, 0.35 * Y),
                          (2.10, 0.3, 0.3 * Y), (2.16, 0.2, 0.2 * Y), (2.18, 0.12, 0.11)], 24, (True, False)), M['camiseta'], R['regiao_peito'])
    bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=False, segments=24, radius1=0.13, radius2=0.125, depth=0.04)
    objeto('gola', bm, M['gola'], R['regiao_peito'], loc=(0, 0, 2.17), esc=(1, 0.88, 1))
    objeto('barriga', lathe([(1.18, 0.315, 0.315 * Y), (1.30, 0.335, 0.335 * Y), (1.45, 0.345, 0.345 * Y), (1.60, 0.338, 0.338 * Y),
                            (1.72, 0.335, 0.335 * Y)], 24, (True, False)), M['camiseta'], R['regiao_barriga'])
    if not menina:
        objeto('barra', lathe([(1.17, 0.322, 0.322 * Y), (1.21, 0.325, 0.325 * Y)], 24, (False, False)), M['gola'], R['regiao_barriga'], subsurf=0)

    # ---------- braços (manga + braço) e mãos
    for s in (-1, 1):
        ombro = Vector((s * 0.36, 0, 2.03))
        dirb = Vector((s * math.sin(0.16), 0, -math.cos(0.16)))
        cot = ombro + dirb * 0.6
        pulso = ombro + dirb * 0.86
        manga = objeto('manga', lathe([(0, 0.112, 0.105), (0.12, 0.115, 0.108), (0.26, 0.112, 0.105)], 16), M['camiseta'], R['regiao_bracos'])
        apontar(manga, ombro + dirb * 0.27, ombro - dirb * 0.02)
        objeto('ombro', esfera(0.115, 20, 14), M['camiseta'], R['regiao_bracos'], loc=ombro, esc=(1, 0.9, 0.95), subsurf=0)
        braco = objeto('braco', lathe([(0, 0.075, 0.072), (0.3, 0.07, 0.068), (0.62, 0.085, 0.08), (0.7, 0.09, 0.086)], 12), M['pele'], R['regiao_bracos'])
        apontar(braco, pulso, ombro + dirb * 0.16)
        # mão: palma + polegar (mitene, amigável)
        mao = objeto('palma', esfera(0.1, 20, 14), M['pele'], R['regiao_maos'], loc=pulso + dirb * 0.09, esc=(0.75, 0.55, 1.05), subsurf=0)
        mao.rotation_euler = (0, -s * 0.16, 0)
        objeto('polegar', esfera(0.04, 14, 10), M['pele'], R['regiao_maos'], loc=pulso + dirb * 0.05 + Vector((-s * 0.02, -0.06, 0)),
               rot=(0.4, 0, 0), esc=(0.8, 0.8, 1.3), subsurf=0)

    # ---------- pernas
    if not menina:
        objeto('bermuda_quadril', lathe([(0.96, 0.31, 0.31 * Y), (1.06, 0.315, 0.315 * Y), (1.19, 0.31, 0.31 * Y)], 24, (False, True)), M['baixo'], R['regiao_pernas'])
        for s in (-1, 1):
            objeto('bermuda_perna', lathe([(0.78, 0.15, 0.145, s * 0.15), (0.9, 0.16, 0.155, s * 0.15), (1.0, 0.165, 0.16, s * 0.14)], 16, (True, False)), M['baixo'], R['regiao_pernas'])
    else:
        objeto('saia', lathe([(0.84, 0.43, 0.38), (0.86, 0.43, 0.38), (0.95, 0.4, 0.35), (1.08, 0.35, 0.29), (1.2, 0.31, 0.24)], 28, (True, False)), M['baixo'], R['regiao_pernas'])
    for s in (-1, 1):
        objeto('perna', lathe([(0.12, 0.08, 0.08, s * 0.155), (0.3, 0.085, 0.085, s * 0.155), (0.5, 0.1, 0.1, s * 0.152),
                              (0.7, 0.11, 0.11, s * 0.15), (0.95, 0.12, 0.12, s * 0.15)], 12), M['pele'], R['regiao_pernas'])
        objeto('meia', lathe([(0.1, 0.085, 0.085, s * 0.155), (0.2, 0.086, 0.086, s * 0.155)], 12, (False, False)), M['meia'], R['regiao_pernas'], subsurf=0)

    # ---------- pés (tênis)
    for s in (-1, 1):
        objeto('tenis', esfera(0.15, 16, 10), M['tenis'], R['regiao_pes'], loc=(s * 0.16, -0.07, 0.1), esc=(0.82, 1.45, 0.62))
        objeto('sola', lathe([(0.0, 0.13, 0.215, 0, -0.07), (0.04, 0.132, 0.218, 0, -0.07)], 16), M['sola'], R['regiao_pes'],
               loc=(s * 0.16, 0, 0.005), subsurf=1)

    return raiz

def contar_triangulos():
    dg = bpy.context.evaluated_depsgraph_get(); t = 0
    for ob in bpy.context.scene.objects:
        if ob.type != 'MESH': continue
        me = ob.evaluated_get(dg).to_mesh()
        me.calc_loop_triangles(); t += len(me.loop_triangles)
        ob.evaluated_get(dg).to_mesh_clear()
    return t

def exportar(tipo):
    construir(tipo)
    tri = contar_triangulos()
    os.makedirs(SAIDA, exist_ok=True)
    glb = os.path.join(SAIDA, f'boneco-{tipo}.glb')
    bpy.ops.export_scene.gltf(filepath=glb, export_format='GLB', use_selection=False, export_apply=True,
                              export_yup=True, export_draco_mesh_compression_enable=False, export_animations=False)
    blend = os.path.join(os.path.dirname(__file__), f'boneco-{tipo}.blend')
    bpy.ops.wm.save_as_mainfile(filepath=blend, compress=True)
    print(f'[BioSense] {tipo}: {tri} triângulos -> {glb} ({os.path.getsize(glb)//1024} KB)')

if __name__ == '__main__':
    for t in (sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else ['menino', 'menina']):
        exportar(t)
