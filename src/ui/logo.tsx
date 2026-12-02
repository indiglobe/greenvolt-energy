import { cn } from "@/lib/utils/cn";
import type { ComponentProps } from "react";

export function LogoIcon({
  fill,
  outline,
  ...props
}: ComponentProps<"svg"> & { fill?: true | "none"; outline?: boolean }) {
  return (
    <svg
      width="100"
      height="100"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M26.0176 26.9404C38.0305 19.8911 51.3157 16.2911 64.5107 18.5986C58.5714 18.5455 45.9635 19.4826 31.8789 29.0391C24.1881 33.8721 17.8146 40.3549 14.0117 47.1572C10.2091 53.959 8.96074 61.1131 11.5918 67.251L11.5996 67.2666C14.5502 73.0271 20.0944 76.1865 26.5469 77.2471C31.3371 78.0343 36.6392 77.6667 41.7861 76.3467C35.9273 78.4016 29.0071 79.462 22.5449 78.9854C14.0909 78.3617 6.48893 75.1189 3.02539 68.126L3.02246 68.1211L2.73438 67.54C-0.108808 61.49 1.29821 54.0804 5.5459 46.8496C9.92695 39.3918 17.3048 32.174 26.0186 26.9414L26.0176 26.9404Z"
        className={cn(
          `fill-primary-800 dark:fill-primary-200 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
        strokeWidth="0.5"
      />
      <path
        d="M65.8213 21.3672C79.7063 21.3684 88.0241 29.5334 89.8555 39.5332H83.6836C81.1549 31.3698 72.6737 24.26 59.6738 24.2568H59.6748C54.5593 24.0618 48.3318 24.8497 42.7021 26.6348C49.365 23.3075 58.3677 21.3672 65.8213 21.3672Z"
        className={cn(
          `fill-secondary-500 dark:fill-secondary-500 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
        strokeWidth="0.5"
      />
      <path
        d="M33.3086 36.1816C33.3289 36.1819 33.3452 36.1824 33.3564 36.1826H33.3779L58.0576 36.2373L52.5049 43.5215H33.377L32.6016 43.5283C31.7298 43.5289 30.9464 43.9336 30.3896 44.5107C29.8345 45.0863 29.4842 45.8544 29.5098 46.6094C29.532 47.4981 29.8067 48.2178 30.2803 48.7412C30.7536 49.2642 31.4081 49.5716 32.1553 49.6689L32.1719 49.6709H45.7598V49.6719L46.0078 49.6729C46.6179 49.6775 47.2612 49.6614 47.9141 49.6465C48.5688 49.6315 49.2356 49.6182 49.8994 49.6299C51.2287 49.6534 52.5313 49.776 53.6846 50.1729C54.8325 50.5679 55.8304 51.2338 56.5605 52.3467C57.2923 53.4621 57.769 55.0488 57.834 57.3105C57.7578 59.8597 56.8225 62.6731 54.8164 64.8525C52.8762 66.9604 49.9205 68.4914 45.7285 68.6055L45.3184 68.6123L18.2129 68.623L23.9854 61.3496H45.4893V61.3594H45.79C46.665 61.3593 47.474 60.9325 48.0537 60.3389C48.5952 59.7843 48.9628 59.0565 48.9854 58.3418V58.1992C48.9605 57.2044 48.5964 56.4251 48.0078 55.8965C47.422 55.3704 46.6338 55.1104 45.79 55.1104H42.0723L42.0742 55.1045H32.3799V55.082L32.1328 55.0801C27.8697 55.0333 24.9921 54.6328 23.1807 53.5088C21.4074 52.4083 20.6112 50.5798 20.6191 47.5049C20.6889 42.4509 24.6134 36.676 32.7246 36.1816L32.7256 36.1826C32.85 36.1795 33.0115 36.1797 33.1436 36.1807C33.2092 36.1811 33.2673 36.1811 33.3086 36.1816Z"
        className={cn(
          `fill-primary-800 dark:fill-primary-200 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
        strokeWidth="0.5"
      />
      <path
        d="M98.4668 43.2383L92.4746 50.4238H71.6826L71.6455 50.6289L70.7549 55.4541L70.7002 55.749H94.1377L88.9971 61.9121H69.5635L69.5254 62.1162L68.5703 67.2959L68.5156 67.5908H94.8652L88.874 74.7773H63.541V74.7559L63.2881 74.7588L59.2002 74.7949L63.4951 43.2383L66.8916 43.2432L67.1416 43.2441V43.2383H98.4668Z"
        className={cn(
          `fill-secondary-500 dark:fill-secondary-500 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
        strokeWidth="0.5"
      />
      <path
        d="M49.4658 73.708C43.7575 77.5868 37.1595 80.5969 31.1748 81.6416H31.1729C28.2496 82.1767 24.1598 82.2876 20.1719 81.707C17.6156 81.3348 15.1185 80.679 13.001 79.6816C14.9278 80.3291 17.0885 80.7252 19.3291 80.9121C23.0486 81.2223 27.0109 80.9653 30.5322 80.3398L30.5371 80.3389C36.8609 79.0893 43.5586 76.7151 49.4658 73.708Z"
        className={cn(
          `fill-secondary-500 dark:fill-secondary-500 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
        strokeWidth="0.5"
      />
    </svg>
  );
}

export function LogoText({
  fill,
  outline,
  ...props
}: ComponentProps<"svg"> & { fill?: true | "none"; outline?: boolean }) {
  return (
    <svg
      width="200"
      height="100"
      viewBox="0 0 200 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g clipPath="url(#clip0_1)">
        <path
          d="M22.7744 63.2461V67.4561H13.3262V71.6494H21.0879V75.5391H13.3867V80.3486H22.7744V84.1611H8.35156V63.2461H22.7744Z"
          className={cn(
            `fill-accent-800 dark:fill-accent-200 stroke-transparent dark:stroke-transparent`,
            {
              "fill-transparent dark:fill-transparent": fill === "none",
              "stroke-foreground dark:stroke-foreground": outline,
            },
          )}
          strokeWidth="0.5"
        />
        <path
          d="M31.2842 63.2266L39.2441 75.2959L39.71 76.002L39.7031 75.1562L39.5996 63.2266H44.54V84.1416H39.6016L31.9033 72.4688L31.4375 71.7627L31.4443 72.6094L31.5439 84.1416H26.5312V63.2266H31.2842Z"
          className={cn(
            `fill-accent-800 dark:fill-accent-200 stroke-transparent dark:stroke-transparent`,
            {
              "fill-transparent dark:fill-transparent": fill === "none",
              "stroke-foreground dark:stroke-foreground": outline,
            },
          )}
          strokeWidth="0.5"
        />
        <path
          d="M64.8906 63.2266V67.4453H58.8975V84.1416H53.9668V67.4453H48V63.2266H64.8906Z"
          className={cn(
            `fill-accent-800 dark:fill-accent-200 stroke-transparent dark:stroke-transparent`,
            {
              "fill-transparent dark:fill-transparent": fill === "none",
              "stroke-foreground dark:stroke-foreground": outline,
            },
          )}
          strokeWidth="0.5"
        />
        <path
          d="M82.6357 63.2266V67.4453H73.502V71.6719H81.2812V75.499H73.502V80.373H82.6357V84.1416H68.3828V63.2266H82.6357Z"
          className={cn(
            `fill-accent-800 dark:fill-accent-200 stroke-transparent dark:stroke-transparent`,
            {
              "fill-transparent dark:fill-transparent": fill === "none",
              "stroke-foreground dark:stroke-foreground": outline,
            },
          )}
          strokeWidth="0.5"
        />
        <path
          d="M96.4521 63.2266C100.159 63.2266 103.164 66.2317 103.164 69.9385V70.1465C103.164 72.7558 101.675 75.0173 99.499 76.1279L99.2627 76.249L99.3975 76.4775L103.908 84.1416H98.29L94.1875 76.9844L94.1162 76.8584H91.9189V84.1416H87.0938V63.2266H96.4521ZM91.9189 73.3975H95.0391C96.7617 73.3972 98.1581 72.001 98.1582 70.2783V70.1855C98.1582 68.4628 96.7618 67.0657 95.0391 67.0654H91.9189V73.3975Z"
          className={cn(
            `fill-accent-800 dark:fill-accent-200 stroke-transparent dark:stroke-transparent`,
            {
              "fill-transparent dark:fill-transparent": fill === "none",
              "stroke-foreground dark:stroke-foreground": outline,
            },
          )}
          strokeWidth="0.5"
        />
        <path
          d="M117.538 63.2266C121.245 63.2266 124.25 66.2317 124.25 69.9385V70.7754C124.25 74.4821 121.245 77.4873 117.538 77.4873H113.005V84.1416H108.18V63.2266H117.538ZM113.005 73.5586H116.125C117.848 73.5584 119.244 72.1621 119.244 70.4395V70.1855C119.244 68.4628 117.848 67.0657 116.125 67.0654H113.005V73.5586Z"
          className={cn(
            `fill-accent-800 dark:fill-accent-200 stroke-transparent dark:stroke-transparent`,
            {
              "fill-transparent dark:fill-transparent": fill === "none",
              "stroke-foreground dark:stroke-foreground": outline,
            },
          )}
          strokeWidth="0.5"
        />
        <path
          d="M137.623 63.2266C141.329 63.2266 144.335 66.2311 144.335 69.9375V70.1455C144.335 72.7546 142.845 75.0165 140.67 76.127L140.434 76.248L140.568 76.4766L145.079 84.1406H139.462L135.359 76.9824L135.287 76.8574H133.091V84.1396H128.266V63.2266H137.623ZM133.091 73.3965H136.21C137.933 73.3964 139.329 72 139.329 70.2773V70.1846C139.329 68.4619 137.933 67.0655 136.21 67.0654H133.091V73.3965Z"
          className={cn(
            `fill-accent-800 dark:fill-accent-200 stroke-transparent dark:stroke-transparent`,
            {
              "fill-transparent dark:fill-transparent": fill === "none",
              "stroke-foreground dark:stroke-foreground": outline,
            },
          )}
          strokeWidth="0.5"
        />
        <path
          d="M154.312 63.2266V84.1416H149.539V63.2266H154.312Z"
          className={cn(
            `fill-accent-800 dark:fill-accent-200 stroke-transparent dark:stroke-transparent`,
            {
              "fill-transparent dark:fill-transparent": fill === "none",
              "stroke-foreground dark:stroke-foreground": outline,
            },
          )}
          strokeWidth="0.5"
        />
        <path
          d="M166.665 63.1719C167.809 63.1719 168.867 63.3425 169.841 63.6816L169.842 63.6826C170.779 64.0043 171.614 64.3981 172.349 64.8604L171.222 69.5059C170.837 69.1278 170.419 68.7918 169.968 68.499C169.39 68.1241 168.794 67.8335 168.181 67.6289H168.182C167.582 67.4236 166.992 67.3194 166.415 67.3193C166.014 67.3193 165.659 67.3757 165.362 67.498C165.07 67.6183 164.833 67.7951 164.665 68.0342C164.494 68.2626 164.41 68.5291 164.41 68.8223C164.41 69.0905 164.473 69.34 164.604 69.5635L164.607 69.5703L164.612 69.5762C164.754 69.7879 164.943 69.9756 165.176 70.1416L165.184 70.1475L165.192 70.1533C165.309 70.2232 165.436 70.2969 165.575 70.374L166.025 70.6162L166.031 70.6191L168.628 71.8945L168.631 71.8955C169.225 72.1775 169.789 72.5116 170.323 72.8975L170.327 72.9004C170.855 73.2672 171.317 73.6921 171.712 74.1748L171.715 74.1787C172.12 74.6561 172.431 75.1993 172.649 75.8096L172.651 75.8145C172.882 76.4187 172.999 77.1166 172.999 77.9121C172.999 79.1155 172.714 80.1786 172.148 81.1074C171.652 81.9086 170.977 82.5671 170.118 83.083L169.739 83.2949C168.703 83.8196 167.469 84.0869 166.027 84.0869C165.181 84.0869 164.349 83.9908 163.533 83.7979H163.534C162.831 83.6286 162.17 83.4022 161.549 83.1201L161.285 82.9961C160.656 82.6812 160.113 82.3231 159.654 81.9248L160.858 77.1494C161.237 77.61 161.663 78.0286 162.136 78.4043L162.141 78.4092C162.766 78.8784 163.433 79.2468 164.14 79.5137C164.848 79.7813 165.554 79.9169 166.255 79.917C166.7 79.917 167.091 79.8526 167.418 79.7158L167.419 79.7168C167.756 79.582 168.026 79.3882 168.212 79.1279C168.41 78.8569 168.51 78.5483 168.51 78.209C168.51 77.8324 168.414 77.4997 168.205 77.2334C168.02 76.9832 167.781 76.7701 167.492 76.5918H167.493C167.224 76.402 166.953 76.2426 166.681 76.1143L164.406 75C163.464 74.5361 162.652 74.0295 161.971 73.4814H161.972C161.395 73.0071 160.933 72.4736 160.583 71.8809L160.439 71.623C160.097 70.9361 159.921 70.1188 159.921 69.1641C159.921 68.2522 160.075 67.4359 160.379 66.7119C160.699 65.9702 161.149 65.3398 161.728 64.8184C162.323 64.2952 163.031 63.8931 163.853 63.6143L163.854 63.6133C164.69 63.3203 165.626 63.1719 166.665 63.1719Z"
          className={cn(
            `fill-accent-800 dark:fill-accent-200 stroke-transparent dark:stroke-transparent`,
            {
              "fill-transparent dark:fill-transparent": fill === "none",
              "stroke-foreground dark:stroke-foreground": outline,
            },
          )}
          strokeWidth="0.5"
        />
        <path
          d="M13.6689 15.8359C15.8365 15.836 17.8449 16.1598 19.6953 16.8047H19.6963C21.5239 17.4321 23.149 18.2056 24.5752 19.1191L22.335 28.3633C21.5494 27.5505 20.6858 26.837 19.7432 26.2256C18.673 25.5314 17.5705 24.9955 16.4385 24.6182C15.3343 24.2407 14.254 24.0498 13.1992 24.0498C12.4658 24.0498 11.8326 24.1528 11.3096 24.3682C10.7918 24.5815 10.3823 24.8918 10.0947 25.3037C9.80393 25.6916 9.66021 26.1438 9.66016 26.6494C9.66019 27.1169 9.76987 27.5458 9.99316 27.9287L9.99707 27.9355L10.001 27.9414C10.2485 28.3126 10.5856 28.6465 11.0039 28.9453L11.0117 28.9512L11.0205 28.957C11.4528 29.2164 11.9705 29.5037 12.5713 29.8184L12.5771 29.8213L17.4463 32.2129L17.4492 32.2148C18.5743 32.7493 19.6436 33.382 20.6562 34.1133L20.6602 34.1162C21.6668 34.8153 22.547 35.6256 23.3008 36.5469L23.3037 36.5508C24.0808 37.4667 24.6784 38.5083 25.0957 39.6768L25.0967 39.6816C25.5395 40.8441 25.7636 42.1802 25.7637 43.6934C25.7636 45.9865 25.2197 48.0195 24.1357 49.7988C23.0511 51.5508 21.5202 52.9441 19.5361 53.9785C17.5563 54.9823 15.2048 55.4892 12.4736 55.4893C10.8697 55.4893 9.29326 55.3061 7.74609 54.9404C6.41562 54.62 5.16177 54.1921 3.98438 53.6572L3.48438 53.4219C2.24367 52.8013 1.177 52.0902 0.279297 51.2939L2.67676 41.7832C3.444 42.7703 4.3222 43.6579 5.31152 44.4443L5.31738 44.4492C6.47453 45.317 7.70649 45.9975 9.01074 46.4902C10.3176 46.9839 11.6148 47.2324 12.9004 47.2324C13.7175 47.2324 14.4203 47.1152 15 46.8721L15.001 46.873C15.6035 46.632 16.0738 46.2928 16.3926 45.8467L16.3916 45.8457C16.7358 45.3754 16.9091 44.8408 16.9092 44.249C16.9092 43.5801 16.7411 43.008 16.3857 42.5557C16.0542 42.1057 15.6218 41.7192 15.0938 41.3945C14.5995 41.0458 14.1026 40.7539 13.6045 40.5195L9.33691 38.4287C7.77896 37.6621 6.40833 36.8319 5.22363 35.9395L4.72754 35.5527C3.47217 34.5201 2.49841 33.3376 1.80371 32.0049C1.14108 30.6794 0.805672 29.1101 0.805664 27.29C0.805688 25.5531 1.10016 23.9917 1.68359 22.6025L1.68262 22.6016C2.29522 21.1826 3.15798 19.9751 4.26855 18.9756L4.26758 18.9746C5.4079 17.974 6.76019 17.2077 8.3252 16.6768L8.32715 16.6758C9.91973 16.117 11.6996 15.836 13.6689 15.8359Z"
          className={cn(
            `fill-primary-800 dark:fill-primary-200 stroke-transparent dark:stroke-transparent`,
            {
              "fill-transparent dark:fill-transparent": fill === "none",
              "stroke-foreground dark:stroke-foreground": outline,
            },
          )}
          strokeWidth="0.5"
        />
        <path
          d="M192.394 63.2266V67.4453H183.26V71.6719H191.039V75.499H183.26V80.373H192.394V84.1416H178.141V63.2266H192.394Z"
          className={cn(
            `fill-accent-800 dark:fill-accent-200 stroke-transparent dark:stroke-transparent`,
            {
              "fill-transparent dark:fill-transparent": fill === "none",
              "stroke-foreground dark:stroke-foreground": outline,
            },
          )}
          strokeWidth="0.5"
        />
        <path
          d="M181.807 15.8359C191.719 15.836 199.755 23.8718 199.755 33.7842V37.541C199.755 47.4534 191.719 55.4892 181.807 55.4893H166.891V15.8359H181.807ZM177.142 47.251H180.967C185.856 47.2508 189.819 43.2874 189.819 38.3984V33.0391C189.819 28.1502 185.856 24.1867 180.967 24.1865H177.142V47.251Z"
          className={cn(
            `fill-primary-800 dark:fill-primary-200 stroke-transparent dark:stroke-transparent`,
            {
              "fill-transparent dark:fill-transparent": fill === "none",
              "stroke-foreground dark:stroke-foreground": outline,
            },
          )}
          strokeWidth="0.5"
        />
        <path
          d="M42.4648 15.8359V30.8857H53.4238V15.8359H63.3359V55.4893H53.4238V39.6162H42.4648V55.4893H31.9844V15.8359H42.4648Z"
          className={cn(
            `fill-primary-800 dark:fill-primary-200 stroke-transparent dark:stroke-transparent`,
            {
              "fill-transparent dark:fill-transparent": fill === "none",
              "stroke-foreground dark:stroke-foreground": outline,
            },
          )}
          strokeWidth="0.5"
        />
        <path
          d="M92.4492 15.8359L106.448 55.4893H95.7412L93.8115 48.6055L93.7598 48.4229H81.9502L81.8994 48.6055L79.9697 55.4893H69.665L83.665 15.8359H92.4492ZM87.6143 28.2158L84.1455 40.5908L84.0566 40.9082H91.6543L91.5645 40.5908L88.0957 28.2158L87.8555 27.3574L87.6143 28.2158Z"
          className={cn(
            `fill-primary-800 dark:fill-primary-200 stroke-transparent dark:stroke-transparent`,
            {
              "fill-transparent dark:fill-transparent": fill === "none",
              "stroke-foreground dark:stroke-foreground": outline,
            },
          )}
          strokeWidth="0.5"
        />
        <path
          d="M123.262 15.8359V30.8857H134.221V15.8359H144.133V55.4893H134.221V39.6162H123.262V55.4893H112.781V15.8359H123.262Z"
          className={cn(
            `fill-primary-800 dark:fill-primary-200 stroke-transparent dark:stroke-transparent`,
            {
              "fill-transparent dark:fill-transparent": fill === "none",
              "stroke-foreground dark:stroke-foreground": outline,
            },
          )}
          strokeWidth="0.5"
        />
        <path
          d="M160.667 15.8359V55.4893H150.359V15.8359H160.667Z"
          className={cn(
            `fill-primary-800 dark:fill-primary-200 stroke-transparent dark:stroke-transparent`,
            {
              "fill-transparent dark:fill-transparent": fill === "none",
              "stroke-foreground dark:stroke-foreground": outline,
            },
          )}
          strokeWidth="0.5"
        />
      </g>
      <defs>
        <clipPath id="clip0_1">
          <rect width="200" height="100" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}
