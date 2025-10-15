var bodyParser = require("body-parser");
var mysql = require('mysql');
var connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'db'
});
module.exports = function(app) {
	app.use(bodyParser.urlencoded({ extended: false }));
	app.use(bodyParser.json()); // Body parser use JSON data
	app.get('/', function (req, res) {
		res.render("index");
    });
    //index.ejs
    app.post('/login', function (req, res) {
		/*if (req.body.first_name == '') {
			if (req.body.last_name == '') {
				res.render("home");
			}
			else {
				res.send('Inavalid Password');
			}
		}
		else {
			res.send('user does not exist');
		}*/

            res.render("home.ejs");
    });


    //home.ejs
    app.post('/home_reset', function (req, res) {
      console.log("req recieved");
      //reset class info
      connection.query("truncate table ranges", function (err, fields) {
          if (!err) {
                  connection.query("truncate table class", function (err, fields) {
                      if (!err) {
                          res.render("home.ejs");
                          }
                          else {
                              console.log('ERROR (home.ejs) : _postrequest_ home_reset:1');
                              res.send(err);
                          }
                      });
                    }
                    else {
                        console.log('ERROR (home.ejs) : _postrequest_ home_reset:2');
                        res.send(err);
                    }
                });
    });
    app.post('/get_class', function (req,res){
      connection.query("Select * from class", function (err, row, fields) {
          res.send(JSON.stringify(row));
      });
    });
    app.post('/delete_last_entry', function (req,res){

    });

    app.post('/home_submit', function (req, res) {
      //getting class details and strength
        var de = req.body.class_de;   //class name
        var st = req.body.class_st;   //class strength
        connection.query("insert into class values ('" + de + "','" + st +"')", function (err, fields) {
            if (!err) {
                connection.query("insert into ranges values ('" + de + "',1,'" + st +"','" + st +"')", function (err, fields) {
                    if (!err) {
                        res.send("Ok");
                      }
                    else {
                        console.log('ERROR (home.ejs) : _postrequest_ home_submit:1');
                        res.send(err);
                      }
                    });
              }
            else {
                console.log('ERROR (home.ejs) : _postrequest_ home_submit:2');
                res.send(err);
            }
        });
		});
	app.post('/final', function (req, res) {
        connection.query("Select * from class", function (err, row, fields) {
            res.render("main.ejs", {data: row});
        });
	});
  app.post('/rooms',function(req,res){
          res.render("rooms.ejs");
  });


//main.ejs
app.post('/class_range',function(req,res){
  var name=req.body.class_name;   //class name
  connection.query("select * from ranges where class_name ='" + name + "'",function(err, row, fields){
    if(!err){
      res.send(JSON.stringify(row));
    }else{
      console.log("ERROR (main.ejs) : _postrequest_ class_range:1");
    }
  });
});
app.post('/room_detail_submit', function (req, res){
  //create a new room
  var name=req.body.room_name;    //room name
  var room_row=parseInt(req.body.rw);   //rows in the room
  var benches=parseInt(req.body.str);   //benches in the room
      connection.query("create table "+name+"(room_classes varchar(20),start_rno int(20),end_rno int(20),total int(20))", function (err, row, fields) {
                  if(!err){
                          connection.query("insert into rooms values ('" + name + "', '" + room_row + "', '" + benches + "')", function (err, row){
                                      if(!err){
                                            res.send("Room Added");
                                      }
                                      else {
                                        console.log("ERROR (main.ejs) : _postrequest_ room_detail_submit:1");
                                        res.send(err);
                                      }
                                });
                          }
                  else{
                          res.send("Room already exist");
                          }
              });
   });
app.post("/room_delete", function (req, res) {
      connection.query("drop table "+req.body.room_name, function (err, row) {
              if(!err){
                connection.query("delete from rooms where room_name ='"+req.body.room_name+"'", function (err, row) {
                        if(!err){
                              res.send("room deleted");
                        }
                        else {
                          console.log("ERROR (main.ejs) : _postrequest_ room_delete");
                          res.send(err);
                        }
                });
              }
              else {
                res.send("room not exist");
              }
      });
});
app.post("/room_class_add", function (req, res) {
  connection.query("Select * from ranges where class_name='"+req.body.added_class+"'", function (err, row1, fields) {
    if(!err){
                connection.query("insert into "+req.body.room_name+" values ('" + req.body.added_class + "'," + row1[0].start_rno + "," + row1[0].end_rno + ","+ row1[0].total +")", function (err, row) {

                        if(!err){
                              res.send("Class Added");
                        }
                        else {
                          console.log("ERROR (main.ejs) : _postrequest_ room_class_add:1");
                          res.send("Room Not Exist");
                          res.send(err);
                        }
                });
            }
            else {
              console.log("ERROR (main.ejs) : _postrequest_ room_class_add:2");
              res.send(err);
            }
           });

});
app.post("/request_room_class", function (req, res) {
  connection.query("Select * from "+req.body.room_name_clss, function (err, row, fields) {
    if(!err){
      res.send(JSON.stringify(row));
    }
    else {
      console.log("ERROR (main.ejs) : _postrequest_ request_room_class:1");
      res.send(err);
    }
  });
});
app.post("/request_room",function (req,res){
  connection.query("Select * from rooms", function (err, row, fields) {
      if(!err){
           res.send(JSON.stringify(row));
      }else {
            console.log("ERROR (main.ejs) : _postrequest_ request_room:1");
            res.send(err);
      }
  });
});


//final .ejs
app.post("/request_room_classes", function (req, res) {
  connection.query("Select * from "+req.body.room_name_cls+"_details", function (err, row, fields) {
    if(!err){
      res.send(JSON.stringify(row));
    }
    else {
      console.log("ERROR (final.ejs) : _postrequest_ request_room_classes:1");
      res.send("No Data");
    }
  });
});


app.post("/request_room_rows", function (req, res) {
  connection.query("Select room_row as abc from rooms where room_name='"+req.body.room_name_cls+"'", function (err, row, fields) {
    if(!err){
     res.send(JSON.stringify(row[0].abc));
   }else {
     console.log("ERROR (final.ejs) : _postrequest_ request_room_rows:1");
   }
  });
});


app.post("/main_refresh",function (req, res){
  connection.query("Select * from class", function (err, row, fields) {
      res.render("main.ejs", {data: row});
  });
});
app.post("/final_room_display",function (req, res){
  connection.query("Select room_name as abc from rooms", function (err, row, fields) {
    res.render("final.ejs",{data:row});
  });
});

app.post("/remove_room_details", function (req, res) {
      connection.query("drop table "+req.body.room_name+"_details", function (err, row) {
              if(!err){
                          res.send("room details removed");
              }
              else {
                res.send("room details not exist");
              }
      });
});




//main part
app.post("/final_room",function (req, res){
                  var name=req.body.room_name;
                  var classes='';
                  var strength; //srength of room
                  var room_row; //rows in class
                  var class_count; //total classes selected for room
                  var i;  //loop variable


                  //precond

                  connection.query("drop table "+name+"_details", function (err, row) {
                          if(!err){
                                      console.log("room details removed");
                          }
                          else {
                            console.log("room details not exist");
                          }
                  });
                  //::precond



  //cmpt1001
                  connection.query("Select count(room_classes) as ab from "+name, function (err, row, fields) {
                    console.log(" count(room_classes) "+row);
                    //getting selected number of classes for a room
                      if(!err){
                          class_count=row[0].ab;
                      }else {
                          console.log("ERROR:final_room:2");
                      }
                      console.log("check condition");
                      if(class_count!=0)
                      {
//cmpt10051
                                            console.log("checked");

                                            connection.query("Select * from "+name+" order by total desc", function (err, row, fields) {
                                                          console.log("cls:"+JSON.stringify(row));
                                                          if(!err){
                                                              classes=row;
                                                          connection.query("Select * from rooms where room_name='"+name+"'", function (err, row, fields) {
                                                              if(!err){
                                                                   room_row = row[0].room_row;
                                                                   strength = row[0].room_strength;
                                                              }else {
                                                                    console.log("ERROR:final_room:1");
                                                              }
                                                          });


                                            //cmpt10031
                                            connection.query("create table "+name+"_details (class_name varchar(20),stud_rno int(10))", function (err, row, fields) {
                                                if(!err){    //cmpt10031 if started
                                                          var a;
                                                          var i;
                                                          var flag=0;
                                                          var rw=1;
                                                          var z=class_count;
                                                          var started=classes[0].room_classes;
                                                          var eachClassSize=(strength/class_count);
                                                          var batch={};
                                                          var t=0;//batch variable
                                                          var j;//operational variable;
                                                          var temp;
                                                          var temp2;
                                                          var flag=0;
                                                          var vgyg=0;
                                                          var val={};
                                                          var b;
                                                          var mwc;
                                                          var hold=0;
                                                          var phases;
                                                          var mn_trigger=0;
                                                          var mn_type=0;
                                                          var mn_running=0;
                                                          var mn_completed=0;
                                                          var merge={};
                                                          var main={};
                                                          main[0]={
                                                                trigger:0,
                                                                type:0,
                                                                running:0,
                                                                completed:0,
                                                          };
                                                          merge[0] = {
                                                                          i:0,
                                                                          j:0
                                                                        };
                                                          var m=0;
                                                          //test
                                                          for(i=0;i<class_count;i++)
                                                          {
                                                                if (main[i] === undefined) {
                                                                      main[i] = {}
                                                                  };
                                                                main[i].trigger = 0;
                                                                main[i].type = class_count;
                                                                main[i].running = 0;
                                                                main[i].completed = 0;
                                                          }
                                                          for(i=0;i<class_count;i++)
                                                          {
                                                                temp=((classes[i].end_rno-classes[i].start_rno)+1);
                                                                if(temp>(strength/2))
                                                                {
                                                                  main[i].type=mn_type;
                                                                  mn_type++;
                                                                }
                                                                else {
                                                                      if(temp<eachClassSize){

                                                                          val[flag]=i;
                                                                          flag++;
                                                                      }else{
                                                                      }
                                                                }
                                                          }
                                                          if(class_count==2){
                                                            flag=0;
                                                          }
                                                          if(flag>1)
                                                          {
                                                                for(i=0;i<(flag-1);i++)
                                                                {
                                                                      t=val[i];
                                                                      if(main[t].type==class_count)
                                                                      {
                                                                            main[t].type=mn_type;
                                                                            main[t].running=1;
                                                                            main[t].trigger=1;
                                                                            temp=((classes[t].end_rno-classes[t].start_rno)+1);
                                                                            for(j=(i+1);j<flag;j++)
                                                                            {
                                                                                  b=val[j];
                                                                                  if(main[b].type==class_count)
                                                                                  {
                                                                                          temp2=((classes[b].end_rno-classes[b].start_rno)+1);
                                                                                          if((temp+temp2)>=eachClassSize){
                                                                                                main[b].type=mn_type;
                                                                                                temp=temp+temp2;
                                                                                                main[b].trigger=1;
                                                                                          }
                                                                                          else{

                                                                                          }
                                                                                  }
                                                                                  else{

                                                                                  }
                                                                            }
                                                                            mn_type++;
                                                                      }
                                                                      else{

                                                                      }
                                                                }
                                                        }
                                                        else{
                                                                console.log("\n\n\n\n\n\n\n\nNO CHANGE \n\n\n\n\n\n\n");
                                                                for(i=0;i<class_count;i++)
                                                                {
                                                                      main[i].trigger=0;
                                                                      main[i].type=i;
                                                                      main[i].running=0;
                                                                      main[i].completed=0;
                                                                      mn_type=i+1;
                                                                  }
                                                        }
                                                        t=1;
                                                        console.log("main:"+JSON.stringify(main));
                                                        hold=main[0].type;
                                                        console.log("hold"+hold);
                                                        while(t<class_count){
                                                              console.log("while hold"+hold);
                                                              if(hold<main[t].type){
                                                                hold=main[t].type;
                                                              }
                                                              else {

                                                              }
                                                              t++;
                                                        }
                                                        console.log("final hold"+hold);
                                                        if(hold>=1){
                                                              phases=mn_type;
                                                              vgyg=flag;
                                                        }else {
                                                              phases=class_count;
                                                              vgyg=0;
                                                        }
                                                          //test
                                                          for(i=0;i<strength;i++)
                                                          {
                                                                console.log("\n\n"+i);
                                                                if(flag!=1)
                                                                {
                                                                    if(z<(phases-1))
                                                                    {
                                                                          z++;
                                                                    }else
                                                                    {
                                                                          z=0;
                                                                    }
                                                                }else{
                                                                }
                                                                mwc=z;

                                                                //test3
                                                                console.log("\n\nz:"+z);
                                                                if(vgyg>1){
                                                                      if(main[z].trigger==1)
                                                                      {
                                                                            t=0;
                                                                            while (t<vgyg) {
                                                                                  if(main[val[t]].type == main[z].type && main[val[t]].running==1)
                                                                                  {
                                                                                        console.log("running continue :"+val[t]);
                                                                                        if(classes[val[t]].start_rno <= classes[val[t]].end_rno)
                                                                                        {
                                                                                            mwc=z;
                                                                                            z=val[t];
                                                                                            console.log("value:"+JSON.stringify(classes[z]));
                                                                                            console.log("a t:"+t);
                                                                                            t=vgyg;
                                                                                            break;
                                                                                            console.log("b");
                                                                                        }else{
                                                                                            console.log("running changing :"+val[t]);
                                                                                            main[val[t]].running=0;
                                                                                            console.log("before main[t].completed"+JSON.stringify(main[t].completed));
                                                                                            main[val[t]].completed=1;
                                                                                            console.log("after main[t].completed"+JSON.stringify(main[t].completed));
                                                                                            console.log("main[val[t]]:"+JSON.stringify(main[val[t]]));
                                                                                            hold=1;
                                                                                            t=vgyg;
                                                                                            break;
                                                                                        }
                                                                                        console.log("a t:"+t);
                                                                                  }
                                                                                  else {

                                                                                  }
                                                                                  t++;
                                                                            }
                                                                            if(hold==1){
                                                                                  t=0;
                                                                                  while (t<vgyg) {
                                                                                        console.log("running on process:"+main[val[t]].completed==0);
                                                                                        console.log("main[1].completed"+main[1].completed);
                                                                                        if(main[val[t]].type == main[z].type && main[val[t]].completed==0){
                                                                                            console.log("main[val[t]]:"+JSON.stringify(main[val[t]]));
                                                                                            main[val[t]].running=1;
                                                                                            console.log("imp");
                                                                                            console.log("val[t]:"+val[t]);
                                                                                            console.log("main[val[t]]:"+JSON.stringify(main[val[t]]));
                                                                                            mwc=z;
                                                                                            z=val[t];
                                                                                            console.log("t:"+t);
                                                                                            console.log("z:"+z);
                                                                                            console.log("imp\n\n");
                                                                                            t=vgyg;
                                                                                            break;
                                                                                        }else {

                                                                                        }
                                                                                        t++;
                                                                                  }
                                                                                  hold=0;
                                                                            }else {

                                                                            }
                                                                          }else {

                                                                          }
                                                                        }else {

                                                                        }
                                                                        console.log("Changed value:"+z);

                                                                //test3
                                                                if(classes[z].start_rno<=classes[z].end_rno){
                                                                            //cmpt10041
                                                                            connection.query("insert into "+name+"_details values ('" + classes[z].room_classes + "'," + classes[z].start_rno +")", function (err, row){
                                                                                if(!err) {
                                                                                }
                                                                                else {
                                                                                    console.log("ERROR:final_room:3");
                                                                                }
                                                                            });
                                                                            //::cmpt10041
                                                                  }
                                                                  else {
                                                                            //cmpt10041
                                                                            connection.query("insert into "+name+"_details values (NULL,NULL)", function (err, row){
                                                                                if(!err) {
                                                                                }
                                                                                else {
                                                                                    console.log("ERROR:final_room:4");
                                                                                }
                                                                            });
                                                                            //::cmpt10041
                                                                  }

                                                                classes[z].start_rno++;
                                                                z=mwc;
                                                                if(rw>=room_row)  {
                                                                    rw=1;
                                                                }
                                                                else   {
                                                                    rw++;
                                                                }
                                                                if(rw==1)
                                                                {
                                                                    if(classes[z].room_classes == started)
                                                                    {
                                                                          if(z>=(phases-1)){
                                                                            z=0;
                                                                          }else{
                                                                            z++;
                                                                          }
                                                                    }
                                                                    else{
                                                                    }
                                                                    started=classes[z].room_classes;
                                                                    flag=1;
                                                                }
                                                                else
                                                                {
                                                                    flag=0;
                                                                }
                                                            }
                                                            //end of for loop
                                                            console.log("\n\nmain:"+JSON.stringify(main));
                                                        } //cmpt10031 if ended
                                                        else
                                                        {
                                                            console.log("ERROR:final_room:5");
                                                        }

                                                      });
                                                      //::cmpt10031


                                        res.send("room details complied");
                                      }else {
                                        res.send("room not exist");
                                      }
                                      });
                                      //::cmpt10051
                          }
                          else{
                                    res.send("Please enter rooms.");
                          }
                          });
    //::cmpt1001
});


//auto controllers
app.post("/auto_generate",function(req,res){
  res.render("auto.ejs");
});
}
