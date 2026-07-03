import '../style/Planet_Table.css';

export default function PlanetTable() {
  return <section>
    <div id="table-header">
      <h2 class="par">Planetary Fact at Glance</h2>
    <p class="par">Below is a comparative table of major planets in our solar system. The data highlights key physical</p>
    <p class='par'>properties used by astronomers and researcher worldwide</p> 
    <br></br>
    <br></br>
    <p class="par"><b>Data about the planets of our solar system (Planetary facts taken from NASA)</b></p></div>

    <table border="10px solid">
      <tr>
        <th colspan="2"></th>
        <th>Name</th>
        <th>Mass(1024kg)</th>
        <th>Diameter(km)</th>
        <th>Density(kg/m3)</th>
        <th>Gravity(m/s2)</th>
      </tr>
      <tr>
        <td colspan="2" rowspan="4" class="col1">Terrestial Planets</td>
        <td class="datarow">Mercury</td>
        <td class="datarow">0.330</td>
        <td class="datarow">4,878</td>
        <td class="datarow">5427</td>
        <td class="datarow">3.7</td>
      </tr>
      <tr>
        <td class="datarow">Venus</td>
        <td class="datarow">4.87</td>
        <td class="datarow">12,104</td>
        <td class="datarow">5243</td>
        <td class="datarow">8.9</td>
      </tr>
      <tr>
        <td class="datarow">Earth</td>
        <td class="datarow">5.97</td>
        <td class="datarow">12,756</td>
        <td class="datarow">5514</td>
        <td class="datarow">9.8</td>
      </tr>
      <tr>
        <td class="datarow">Mars</td>
        <td class="datarow">0.642</td>
        <td class="datarow">6,792</td>
        <td class="datarow">3933</td>
        <td class="datarow">3.7</td>
      </tr>
      <tr>
        <td rowspan="4" class="col1">Jovian Planets</td>
        <td rowspan="2" class="col1">Gas Giants</td>
        <td class="datarow">Jupiter</td>
        <td class="datarow">1898</td>
        <td class="datarow">142,984</td>
        <td class="datarow">1326</td>
        <td class="datarow">23.1</td>
      </tr>
      <tr>
        <td class="datarow">Saturn</td>
        <td class="datarow">568</td>
        <td class="datarow">120,536</td>
        <td class="datarow">687</td>
        <td class="datarow">9.0</td>
      </tr>
      <tr>
        <td rowspan="2" class="col1">Ice Giants</td>
        <td class="datarow">Uranus</td>
        <td class="datarow">86.8</td>
        <td class="datarow">51,118</td>
        <td class="datarow">1271</td>
        <td class="datarow">8.7</td>
      </tr>
      <tr>
        <td class="datarow">Neptune</td>
        <td class="datarow">102</td>
        <td class="datarow">49,528</td>
        <td class="datarow">1638</td>
        <td class="datarow">11.0</td>
      </tr>
      <tr>
        <td colspan="2" class="col1">Dwarf Planets</td>
        <td class="datarow">Pluto</td>
        <td class="datarow">0.0146</td>
        <td class="datarow">2,370</td>
        <td class="datarow">2095</td>
        <td class="datarow">0.7</td>
      </tr>
    </table>
  </section>;
}