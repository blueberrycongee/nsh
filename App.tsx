import { mount, List, View, Text, signal } from "nsh";
import { Window } from "nsh/desktop";
function App() {
  const last = signal("none");
  const items = Array.from({length: 12}, (_,i) => i);
  return <View class="flex-1 bg-white pt-10 px-4">
    <Text class="h-10 text-slate-800">Pressed {last()}</Text>
    <List testID="list" each={items} initialScrollAtEnd estimatedItemSize={60} style={{height:360}}>
      {i => <View testID={"row"+i()} class="group h-[60px] flex-row items-center">
        <View class="w-[160px]">
          <View testID={"bubble"+i()} class="relative h-10 w-[160px] flex-row items-center px-3 rounded-xl bg-slate-100">
            <Text class="text-slate-800">Message {i()}</Text>
            <View class="absolute top-0 bottom-0 -right-8 w-8 z-30 justify-center opacity-0 group-hover:opacity-100" style={{pointerEvents:"box-none"}}>
              <View testID={"more"+i()} onPress={()=>last.set("more"+i())} class="size-8 hover:bg-blue-200 rounded-lg items-center justify-center"><Text class="text-slate-900">•••</Text></View>
            </View>
            <View class="absolute top-0 bottom-0 -right-16 w-8 z-30 justify-center" style={{pointerEvents:"box-none"}}>
              <View testID={"copy"+i()} onPress={()=>last.set("copy"+i())} class="size-8 hover:bg-blue-200 opacity-0 group-hover:opacity-100 rounded-lg items-center justify-center"><Text class="text-xs text-slate-900">Copy</Text></View>
            </View>
            <View/><View/><View/><View/><View/><View/><View/><View/><View/>
          </View>
        </View>
      </View>}
    </List>
  </View>
}
mount(()=><Window id="main">{App}</Window>);
