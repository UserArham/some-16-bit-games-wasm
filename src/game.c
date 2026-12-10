static float x=80.0f,y=390.0f,vx=0.0f,vy=0.0f;
static int left=0,right=0,grounded=1;
static const float gravity=1250.0f,max_speed=280.0f,accel=1800.0f,friction=0.82f;
__attribute__((export_name("set_input"))) void set_input(int l,int r){left=l;right=r;}
__attribute__((export_name("jump"))) void jump(void){if(grounded){vy=-520.0f;grounded=0;}}
__attribute__((export_name("update"))) void update(float dt){
  if(left)vx-=accel*dt;if(right)vx+=accel*dt;if(!left&&!right)vx*=friction;
  if(vx>max_speed)vx=max_speed;if(vx< -max_speed)vx=-max_speed;
  vy+=gravity*dt;x+=vx*dt;y+=vy*dt;
}
__attribute__((export_name("land"))) void land(float top){y=top;vy=0.0f;grounded=1;}
__attribute__((export_name("set_y"))) void set_y(float value){y=value;}
__attribute__((export_name("set_x"))) void set_x(float value){x=value;}
__attribute__((export_name("set_vy"))) void set_vy(float value){vy=value;}
__attribute__((export_name("set_grounded"))) void set_grounded(int value){grounded=value;}
__attribute__((export_name("get_x"))) float get_x(void){return x;}
__attribute__((export_name("get_y"))) float get_y(void){return y;}
__attribute__((export_name("get_vx"))) float get_vx(void){return vx;}
__attribute__((export_name("get_vy"))) float get_vy(void){return vy;}
__attribute__((export_name("is_grounded"))) int is_grounded(void){return grounded;}
__attribute__((export_name("reset"))) void reset(void){x=80.0f;y=390.0f;vx=0.0f;vy=0.0f;left=0;right=0;grounded=1;}
