import { CommandDemo } from "@/components/cmd.demo";
import type { R2WCBaseProps } from "@r2wc/core";
import r2wc from "@r2wc/react-to-web-component";
import cmdkStyles from "./cmdk.css?inline";

function CmdkRoot({ container }: R2WCBaseProps) {
  return (
    <>
      <style>{cmdkStyles}</style>
      <CommandDemo portalContainer={container} />
    </>
  );
}

const Cmdk = r2wc(CmdkRoot, {
  shadow: "open",
});

if (!customElements.get("cmd-k")) {
  customElements.define("cmd-k", Cmdk);
}
