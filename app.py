import streamlit as st
import streamlit.components.v1 as components
from pathlib import Path

st.set_page_config(page_title='ArogyaConnect', page_icon='🩺', layout='wide', initial_sidebar_state='collapsed')

BASE = Path(__file__).parent
html = (BASE / 'index.html').read_text(encoding='utf-8')
css = (BASE / 'style.css').read_text(encoding='utf-8')
js = (BASE / 'app.js').read_text(encoding='utf-8')

# Bundle the original frontend into one Streamlit component so deployment only needs app.py + requirements.
html = html.replace('<link href="style.css" rel="stylesheet">', f'<style>{css}</style>')
html = html.replace('<script src="app.js"></script>', f'<script>{js}</script>')
components.html(html, height=1000, scrolling=True)
