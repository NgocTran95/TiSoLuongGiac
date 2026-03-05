function ExecuteScript(strId)
{
  switch (strId)
  {
      case "5jkWaND9ESR":
        Script1();
        break;
      case "5a1IjTYhI6n":
        Script2();
        break;
  }
}

function Script1()
{
  let player = GetPlayer();

let distance = player.GetVar("KhoangCach");
let studentHigh = player.GetVar("ChieuCao");

let angleTan = (15 - studentHigh)/distance;
let degree = Math.atan(angleTan)*180/Math.PI;
player.SetVar("GocDo", degree);
}

function Script2()
{
  let player = GetPlayer();

let ketqua = player.GetVar("KetQuaTinh");

let isCorrect = Math.abs(15 - ketqua) < 0.1

player.SetVar("isCorrect", isCorrect); 


}

